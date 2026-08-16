/**
 * Browser half of the background media transport: upload a picked local file
 * to the Host media store and best-effort delete stored files no longer
 * referenced. Both use plain same-origin fetch against the webserver routes
 * the node half registers; failures surface through the settings row.
 */

import { BACKGROUND_MEDIA_MOUNT, BACKGROUND_MEDIA_UPLOAD } from '../background-settings.ts'

/** Result of one background media upload attempt. */
export type MediaUploadResult =
  | { ok: true; url: string }
  | { ok: false; reason: 'too-large' | 'failed' }

/**
 * True when a settings URL points at this plugin's own served media mount
 * (the only URLs a stored file backs; remote URLs are never deleted).
 * @param url - background image or video URL.
 * @returns whether the URL names a stored media file.
 */
export function isLocalMediaUrl(url: string): boolean {
  return url.startsWith(`${BACKGROUND_MEDIA_MOUNT}/`)
}

/**
 * Best-effort delete of one stored background media file. Fire-and-forget:
 * cleanup must never surface through the settings flow, so network failures
 * are swallowed.
 * @param url - background media URL; no-op unless it names a stored file.
 */
export function deleteLocalMedia(url: string): void {
  if (!isLocalMediaUrl(url)) return
  void fetch(url, { method: 'DELETE' }).catch(() => {})
}

/**
 * Upload one picked file as background media to the Host media store and
 * resolve the served URL path to persist. A 413 (body over the Host cap)
 * reports `too-large`; any other failure reports `failed`.
 * @param file - the browser-picked media file.
 * @returns the upload outcome.
 */
export async function uploadMedia(file: File): Promise<MediaUploadResult> {
  try {
    const response = await fetch(BACKGROUND_MEDIA_UPLOAD, {
      method: 'POST',
      headers: { 'content-type': file.type },
      body: file,
    })
    if (response.status === 413) return { ok: false, reason: 'too-large' }
    if (!response.ok) return { ok: false, reason: 'failed' }
    const body = await response.json() as { url?: unknown }
    if (typeof body.url !== 'string' || body.url === '') return { ok: false, reason: 'failed' }
    return { ok: true, url: body.url }
  } catch {
    return { ok: false, reason: 'failed' }
  }
}
