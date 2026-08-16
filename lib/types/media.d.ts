/**
 * Node-half background media store: HTTP upload, serve, and delete for the
 * files behind the plugin's `ui-background` settings URLs. Files live below
 * `$DSH_HOME/media/background` and are addressed by the served `/bg/<id>.<ext>`
 * path the browser half stores in the settings document, so the durable
 * settings stay small regardless of file size.
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
/**
 * Create the upload route handler: reads the raw POST body as one media file,
 * streams it under {@link root} (aborting past the byte cap), and answers the
 * served URL path. Owns its error responses so a client-visible status
 * (413/415/400) is written before the webserver's generic 400 containment.
 * @param root - absolute directory storing uploaded background media.
 * @param maxBytes - maximum accepted body bytes for one upload.
 * @returns the webserver route handler for `BACKGROUND_MEDIA_UPLOAD`.
 */
export declare function mediaUploadHandler(root: string, maxBytes: number): (req: IncomingMessage, res: ServerResponse) => Promise<void>;
/**
 * Create the file route handler: serves a stored media file (GET/HEAD) and
 * deletes it (DELETE). Only whitelisted single file names inside {@link root}
 * are reachable; anything else is a client error, and a missing file is 404.
 * @param root - absolute directory storing uploaded background media.
 * @returns the webserver route handler for `BACKGROUND_MEDIA_MOUNT`.
 */
export declare function mediaFileHandler(root: string): (req: IncomingMessage, res: ServerResponse) => Promise<void>;
//# sourceMappingURL=media.d.ts.map