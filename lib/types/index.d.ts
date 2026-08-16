/** Host registration for the browser background preference. */
import type { Context } from '@deepseek-ai/cordis';
import z from '@deepseek-ai/schemastery';
export { BACKGROUND_IMAGE_FIELD, BACKGROUND_MEDIA_MOUNT, BACKGROUND_MEDIA_UPLOAD, BACKGROUND_SETTINGS_NAMESPACE, BACKGROUND_VIDEO_FIELD, type BackgroundSettings, } from './background-settings.ts';
/** Default maximum accepted bytes for one uploaded background media file. */
export declare const DEFAULT_MAX_MEDIA_BYTES: number;
/** Background media store configuration. */
export interface Config {
    /** Maximum accepted bytes for one uploaded background media file. */
    maxMediaBytes?: number;
    /** Directory storing uploaded background media; defaults below `DSH_HOME`. */
    root?: string;
}
/** Validated background media store configuration. */
export declare const Config: z<Config>;
/**
 * Register the durable background section and the media store routes when the
 * Host settings service and webserver are composed. The two contributions are
 * independent: settings registration does not depend on a webserver being
 * present, and the media routes wait for one without blocking startup.
 * @param ctx - Host context that may acquire the settings service.
 * @param config - validated media store configuration (defaults when absent).
 */
export declare function apply(ctx: Context, config?: Config): void;
//# sourceMappingURL=index.d.ts.map