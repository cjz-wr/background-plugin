/** Background preferences stored in the Host user-settings document. */
import z from '@deepseek-ai/schemastery';
/** Settings namespace owned by the background plugin. */
export declare const BACKGROUND_SETTINGS_NAMESPACE = "ui-background";
/** Field carrying the background image URL ('' = none). */
export declare const BACKGROUND_IMAGE_FIELD = "image";
/** Field carrying the background video URL ('' = none). */
export declare const BACKGROUND_VIDEO_FIELD = "video";
/** Field carrying the sidebar background opacity (0 = transparent, 1 = opaque). */
export declare const BACKGROUND_SIDEBAR_OPACITY_FIELD = "sidebarOpacity";
/** Field carrying the composer surface opacity (0 = transparent, 1 = opaque). */
export declare const BACKGROUND_COMPOSER_OPACITY_FIELD = "composerOpacity";
/** Default sidebar background opacity while a background is active. */
export declare const DEFAULT_SIDEBAR_OPACITY = 0.8;
/** Default composer surface opacity while a background is active. */
export declare const DEFAULT_COMPOSER_OPACITY = 0.8;
/** Web mount prefix that serves uploaded background media files. */
export declare const BACKGROUND_MEDIA_MOUNT = "/bg";
/** Upload endpoint receiving background media POST bodies (raw file bytes). */
export declare const BACKGROUND_MEDIA_UPLOAD = "/bg/upload";
/** Durable background section shared by the Host schema and the browser scope. */
export interface BackgroundSettings {
    /** Background image URL; empty means no image background. */
    image: string;
    /** Background video URL; empty means no video background. */
    video: string;
    /** Sidebar background opacity (0-1) while a background is active. */
    sidebarOpacity: number;
    /** Composer surface opacity (0-1) while a background is active. */
    composerOpacity: number;
}
/** Durable background schema; also the wire envelope the browser scope validates against. */
export declare const BackgroundSettingsSchema: z<BackgroundSettings>;
//# sourceMappingURL=background-settings.d.ts.map