import z from "@deepseek-ai/schemastery";
import { settingsNamespace } from "@deepseek-ai/dsh-settings";
import { dshHomePath } from "@deepseek-ai/dsh-home-paths";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { createWriteStream } from "node:fs";
import { mkdir, readFile, rename, unlink } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";
//#region lib/types/background-settings.js
/** Background preferences stored in the Host user-settings document. */
/** Settings namespace owned by the background plugin. */
const BACKGROUND_SETTINGS_NAMESPACE = "ui-background";
/** Field carrying the background image URL ('' = none). */
const BACKGROUND_IMAGE_FIELD = "image";
/** Field carrying the background video URL ('' = none). */
const BACKGROUND_VIDEO_FIELD = "video";
/** Field carrying the sidebar background opacity (0 = transparent, 1 = opaque). */
const BACKGROUND_SIDEBAR_OPACITY_FIELD = "sidebarOpacity";
/** Field carrying the composer surface opacity (0 = transparent, 1 = opaque). */
const BACKGROUND_COMPOSER_OPACITY_FIELD = "composerOpacity";
/** Default sidebar background opacity while a background is active. */
const DEFAULT_SIDEBAR_OPACITY = .8;
/** Default composer surface opacity while a background is active. */
const DEFAULT_COMPOSER_OPACITY = .8;
/** Web mount prefix that serves uploaded background media files. */
const BACKGROUND_MEDIA_MOUNT = "/bg";
/** Upload endpoint receiving background media POST bodies (raw file bytes). */
const BACKGROUND_MEDIA_UPLOAD = `/bg/upload`;
/** Durable background schema; also the wire envelope the browser scope validates against. */
const BackgroundSettingsSchema = z.object({
	[BACKGROUND_IMAGE_FIELD]: z.string().default(""),
	[BACKGROUND_VIDEO_FIELD]: z.string().default(""),
	[BACKGROUND_SIDEBAR_OPACITY_FIELD]: z.number().min(0).max(1).default(DEFAULT_SIDEBAR_OPACITY),
	[BACKGROUND_COMPOSER_OPACITY_FIELD]: z.number().min(0).max(1).default(DEFAULT_COMPOSER_OPACITY)
});
//#endregion
//#region lib/types/media.js
/**
* Node-half background media store: HTTP upload, serve, and delete for the
* files behind the plugin's `ui-background` settings URLs. Files live below
* `$DSH_HOME/media/background` and are addressed by the served `/bg/<id>.<ext>`
* path the browser half stores in the settings document, so the durable
* settings stay small regardless of file size.
*/
/** Accepted background media types keyed by the extension stored on disk. */
const MEDIA_TYPES = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp",
	".gif": "image/gif",
	".avif": "image/avif",
	".bmp": "image/bmp",
	".svg": "image/svg+xml",
	".mp4": "video/mp4",
	".webm": "video/webm",
	".ogv": "video/ogg",
	".mov": "video/quicktime"
};
/** First extension accepted for each media type (the one the store writes). */
const EXT_BY_TYPE = Object.fromEntries(Object.entries(MEDIA_TYPES).map(([ext, type]) => [type, ext]));
/** Stored file names: a UUID-ish id plus one whitelisted extension. */
const FILE_NAME = /^[0-9a-f-]+\.(?:png|jpe?g|webp|gif|avif|bmp|svg|mp4|webm|ogv|mov)$/;
/** Upload aborted because the body exceeded the configured byte cap. */
var MediaTooLargeError = class extends Error {
	constructor() {
		super("background media upload exceeds the configured byte cap");
	}
};
/** Write a JSON response carrying a machine-readable error code. */
function json(res, status, body) {
	res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
	res.end(JSON.stringify(body));
}
/** Strip the mount prefix from a request pathname, URL-decoded. */
function mediaName(pathname) {
	return decodeURIComponent(pathname.slice(4));
}
/** True when the name is a single stored file name with no path separators. */
function isStoredName(name) {
	return name !== "" && !name.includes("/") && !name.includes("\\") && FILE_NAME.test(name);
}
/**
* Create the upload route handler: reads the raw POST body as one media file,
* streams it under {@link root} (aborting past the byte cap), and answers the
* served URL path. Owns its error responses so a client-visible status
* (413/415/400) is written before the webserver's generic 400 containment.
* @param root - absolute directory storing uploaded background media.
* @param maxBytes - maximum accepted body bytes for one upload.
* @returns the webserver route handler for `BACKGROUND_MEDIA_UPLOAD`.
*/
function mediaUploadHandler(root, maxBytes) {
	return async (req, res) => {
		if (req.method !== "POST") {
			json(res, 405, { error: "method-not-allowed" });
			return;
		}
		const ext = EXT_BY_TYPE[(req.headers["content-type"] ?? "").split(";")[0].trim().toLowerCase()];
		if (ext === void 0) {
			json(res, 415, { error: "unsupported-type" });
			return;
		}
		if (Number(req.headers["content-length"] ?? 0) > maxBytes) {
			json(res, 413, { error: "too-large" });
			return;
		}
		await mkdir(root, { recursive: true });
		const id = randomUUID();
		const target = join(root, `${id}${ext}`);
		const temp = `${target}.tmp`;
		const out = createWriteStream(temp, { flags: "wx" });
		let written = 0;
		try {
			for await (const chunk of req) {
				written += chunk.length;
				if (written > maxBytes) throw new MediaTooLargeError();
				if (!out.write(chunk)) await once(out, "drain");
			}
			out.end();
			await once(out, "finish");
			if (written === 0) {
				await unlink(temp).catch(() => {});
				json(res, 400, { error: "empty" });
				return;
			}
			await rename(temp, target);
		} catch (error) {
			out.destroy();
			await unlink(temp).catch(() => {});
			if (error instanceof MediaTooLargeError) {
				json(res, 413, { error: "too-large" });
				return;
			}
			throw error;
		}
		json(res, 200, { url: `/bg/${id}${ext}` });
	};
}
/**
* Create the file route handler: serves a stored media file (GET/HEAD) and
* deletes it (DELETE). Only whitelisted single file names inside {@link root}
* are reachable; anything else is a client error, and a missing file is 404.
* @param root - absolute directory storing uploaded background media.
* @returns the webserver route handler for `BACKGROUND_MEDIA_MOUNT`.
*/
function mediaFileHandler(root) {
	const anchored = resolve(root);
	return async (req, res) => {
		const method = req.method ?? "GET";
		let name;
		try {
			name = mediaName(new URL(req.url ?? "/", "http://x").pathname);
		} catch {
			json(res, 400, { error: "invalid-name" });
			return;
		}
		if (!isStoredName(name)) {
			json(res, 400, { error: "invalid-name" });
			return;
		}
		const target = resolve(join(anchored, name));
		if (!target.startsWith(anchored + sep)) {
			json(res, 403, { error: "forbidden" });
			return;
		}
		if (method === "DELETE") {
			await unlink(target).catch(() => {});
			res.writeHead(204);
			res.end();
			return;
		}
		if (method !== "GET" && method !== "HEAD") {
			json(res, 405, { error: "method-not-allowed" });
			return;
		}
		try {
			const body = await readFile(target);
			res.writeHead(200, { "content-type": MEDIA_TYPES[extname(name)] ?? "application/octet-stream" });
			res.end(method === "HEAD" ? void 0 : body);
		} catch {
			json(res, 404, { error: "not-found" });
		}
	};
}
//#endregion
//#region lib/types/index.js
/** Host registration for the browser background preference. */
/** Default maximum accepted bytes for one uploaded background media file. */
const DEFAULT_MAX_MEDIA_BYTES = 512 * 1024 * 1024;
/** Validated background media store configuration. */
const Config = z.object({
	maxMediaBytes: z.number().step(1).min(1).default(DEFAULT_MAX_MEDIA_BYTES),
	root: z.string()
});
/**
* Register the durable background section and the media store routes when the
* Host settings service and webserver are composed. The two contributions are
* independent: settings registration does not depend on a webserver being
* present, and the media routes wait for one without blocking startup.
* @param ctx - Host context that may acquire the settings service.
* @param config - validated media store configuration (defaults when absent).
*/
function apply(ctx, config) {
	ctx.inject(["settings"], (settingsCtx) => {
		settingsCtx.settings.register(settingsNamespace(BACKGROUND_SETTINGS_NAMESPACE), BackgroundSettingsSchema);
	});
	ctx.inject(["webServer"], (webCtx) => {
		const root = config?.root ?? dshHomePath("media", "background");
		const maxBytes = config?.maxMediaBytes ?? 536870912;
		webCtx.effect(() => {
			const disposeUpload = webCtx.webServer.register({
				kind: "exact",
				path: BACKGROUND_MEDIA_UPLOAD,
				handler: mediaUploadHandler(root, maxBytes)
			});
			const disposeFiles = webCtx.webServer.register({
				kind: "prefix",
				path: "/bg",
				handler: mediaFileHandler(root)
			});
			return () => {
				disposeUpload();
				disposeFiles();
			};
		}, "ui-background: media store routes");
	});
}
//#endregion
export { BACKGROUND_IMAGE_FIELD, BACKGROUND_MEDIA_MOUNT, BACKGROUND_MEDIA_UPLOAD, BACKGROUND_SETTINGS_NAMESPACE, BACKGROUND_VIDEO_FIELD, Config, DEFAULT_MAX_MEDIA_BYTES, apply };
