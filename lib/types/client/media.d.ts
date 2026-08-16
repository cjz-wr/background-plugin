/**
 * Browser half of the background media transport: upload a picked local file
 * to the Host media store and best-effort delete stored files no longer
 * referenced. Both use plain same-origin fetch against the webserver routes
 * the node half registers; failures surface through the settings row.
 */
/** Result of one background media upload attempt. */
export type MediaUploadResult = {
    ok: true;
    url: string;
} | {
    ok: false;
    reason: 'too-large' | 'failed';
};
/**
 * True when a settings URL points at this plugin's own served media mount
 * (the only URLs a stored file backs; remote URLs are never deleted).
 * @param url - background image or video URL.
 * @returns whether the URL names a stored media file.
 */
export declare function isLocalMediaUrl(url: string): boolean;
/**
 * Best-effort delete of one stored background media file. Fire-and-forget:
 * cleanup must never surface through the settings flow, so network failures
 * are swallowed.
 * @param url - background media URL; no-op unless it names a stored file.
 */
export declare function deleteLocalMedia(url: string): void;
/**
 * Upload one picked file as background media to the Host media store and
 * resolve the served URL path to persist. A 413 (body over the Host cap)
 * reports `too-large`; any other failure reports `failed`.
 * @param file - the browser-picked media file.
 * @returns the upload outcome.
 */
export declare function uploadMedia(file: File): Promise<MediaUploadResult>;
//# sourceMappingURL=media.d.ts.map