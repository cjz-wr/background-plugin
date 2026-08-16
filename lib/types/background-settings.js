/** Background preferences stored in the Host user-settings document. */
import z from '@deepseek-ai/schemastery';
/** Settings namespace owned by the background plugin. */
export const BACKGROUND_SETTINGS_NAMESPACE = 'ui-background';
/** Field carrying the background image URL ('' = none). */
export const BACKGROUND_IMAGE_FIELD = 'image';
/** Field carrying the background video URL ('' = none). */
export const BACKGROUND_VIDEO_FIELD = 'video';
/** Field carrying the sidebar background opacity (0 = transparent, 1 = opaque). */
export const BACKGROUND_SIDEBAR_OPACITY_FIELD = 'sidebarOpacity';
/** Field carrying the composer surface opacity (0 = transparent, 1 = opaque). */
export const BACKGROUND_COMPOSER_OPACITY_FIELD = 'composerOpacity';
/** Default sidebar background opacity while a background is active. */
export const DEFAULT_SIDEBAR_OPACITY = 0.8;
/** Default composer surface opacity while a background is active. */
export const DEFAULT_COMPOSER_OPACITY = 0.8;
/** Web mount prefix that serves uploaded background media files. */
export const BACKGROUND_MEDIA_MOUNT = '/bg';
/** Upload endpoint receiving background media POST bodies (raw file bytes). */
export const BACKGROUND_MEDIA_UPLOAD = `${BACKGROUND_MEDIA_MOUNT}/upload`;
/** Durable background schema; also the wire envelope the browser scope validates against. */
export const BackgroundSettingsSchema = z.object({
    [BACKGROUND_IMAGE_FIELD]: z.string().default(''),
    [BACKGROUND_VIDEO_FIELD]: z.string().default(''),
    [BACKGROUND_SIDEBAR_OPACITY_FIELD]: z.number().min(0).max(1).default(DEFAULT_SIDEBAR_OPACITY),
    [BACKGROUND_COMPOSER_OPACITY_FIELD]: z.number().min(0).max(1).default(DEFAULT_COMPOSER_OPACITY),
});
//# sourceMappingURL=background-settings.js.map