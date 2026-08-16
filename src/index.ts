/** Host registration for the browser background preference. */

import type { Context } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'
import { settingsNamespace } from '@deepseek-ai/dsh-settings'
import type {} from '@deepseek-ai/dsh-host-webserver'
import { dshHomePath } from '@deepseek-ai/dsh-home-paths'
import { BACKGROUND_SETTINGS_NAMESPACE, BackgroundSettingsSchema } from './background-settings.ts'
import { mediaFileHandler, mediaUploadHandler } from './media.ts'
import { BACKGROUND_MEDIA_MOUNT, BACKGROUND_MEDIA_UPLOAD } from './background-settings.ts'

export {
  BACKGROUND_IMAGE_FIELD, BACKGROUND_MEDIA_MOUNT, BACKGROUND_MEDIA_UPLOAD,
  BACKGROUND_SETTINGS_NAMESPACE, BACKGROUND_VIDEO_FIELD,
  type BackgroundSettings,
} from './background-settings.ts'

/** Default maximum accepted bytes for one uploaded background media file. */
export const DEFAULT_MAX_MEDIA_BYTES = 512 * 1024 * 1024

/** Background media store configuration. */
export interface Config {
  /** Maximum accepted bytes for one uploaded background media file. */
  maxMediaBytes?: number
  /** Directory storing uploaded background media; defaults below `DSH_HOME`. */
  root?: string
}

/** Validated background media store configuration. */
export const Config: z<Config> = z.object({
  maxMediaBytes: z.number().step(1).min(1).default(DEFAULT_MAX_MEDIA_BYTES),
  root: z.string(),
})

/**
 * Register the durable background section and the media store routes when the
 * Host settings service and webserver are composed. The two contributions are
 * independent: settings registration does not depend on a webserver being
 * present, and the media routes wait for one without blocking startup.
 * @param ctx - Host context that may acquire the settings service.
 * @param config - validated media store configuration (defaults when absent).
 */
export function apply(ctx: Context, config?: Config): void {
  ctx.inject(['settings'], (settingsCtx) => {
    settingsCtx.settings.register(settingsNamespace(BACKGROUND_SETTINGS_NAMESPACE), BackgroundSettingsSchema)
  })
  ctx.inject(['webServer'], (webCtx) => {
    const root = config?.root ?? dshHomePath('media', 'background')
    const maxBytes = config?.maxMediaBytes ?? DEFAULT_MAX_MEDIA_BYTES
    webCtx.effect(() => {
      const disposeUpload = webCtx.webServer.register({
        kind: 'exact',
        path: BACKGROUND_MEDIA_UPLOAD,
        handler: mediaUploadHandler(root, maxBytes),
      })
      const disposeFiles = webCtx.webServer.register({
        kind: 'prefix',
        path: BACKGROUND_MEDIA_MOUNT,
        handler: mediaFileHandler(root),
      })
      return () => {
        disposeUpload()
        disposeFiles()
      }
    }, 'ui-background: media store routes')
  })
}
