/**
 * Global background DOM applier: projects the BackgroundSnapshot onto the
 * document — one fixed, full-viewport layer behind the app frame showing the
 * image or video, plus the `--dsw-app-bg-layer` switch that makes the frame
 * transparent so the layer shows through. Pure DOM writes, no React
 * involvement; the presenter only ever removes what it wrote itself, so
 * foreign attributes, metadata, and inline styles survive.
 */
import type { BackgroundSnapshot } from './background-runtime.ts'

/** Body variable the app frame reads to let the background layer show through. */
export const BACKGROUND_LAYER_VARIABLE = '--dsw-app-bg-layer'

/** Body variable the left sidebar surfaces read for their own background share. */
export const SIDEBAR_LAYER_VARIABLE = '--dsw-sidebar-bg-layer'

/** Body variable the right-sidebar surface reads for its own background share. */
export const DETAILS_LAYER_VARIABLE = '--dsw-details-bg-layer'

/** Body variable the composer surface reads for its own background share. */
export const COMPOSER_LAYER_VARIABLE = '--dsw-composer-bg-layer'

/** Semi-transparent scrim over the media that keeps foreground content readable. */
export const BACKGROUND_SCRIM = 'rgba(0, 0, 0, 0.35)'

const LAYER_STYLE: Readonly<Record<string, string>> = {
  position: 'fixed',
  inset: '0',
  zIndex: '-1',
  pointerEvents: 'none',
  overflow: 'hidden',
}

const MEDIA_STYLE: Readonly<Record<string, string>> = {
  position: 'absolute',
  inset: '0',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  // Crop toward the image's top so the visible part is never anchored to the
  // bottom edge of the frame.
  objectPosition: 'center top',
}

/** The scrim stacks above the media (z-index 1) while the layer stays below the app. */
const SCRIM_STYLE: Readonly<Record<string, string>> = {
  position: 'absolute',
  inset: '0',
  zIndex: '1',
  background: BACKGROUND_SCRIM,
}

function applyStyle(element: HTMLElement, styles: Readonly<Record<string, string>>): void {
  // Direct property assignment: setProperty's propertyName takes the kebab-case
  // name, and the camelCase keys here would otherwise leave z-index unset —
  // which would let the fixed layer paint over the app content below.
  for (const [property, value] of Object.entries(styles)) {
    (element.style as unknown as Record<string, string>)[property] = value
  }
}

/** Applies background snapshots to the document; one instance per plugin fiber. */
export class BackgroundPresenter {
  private layer: HTMLDivElement | undefined
  private media: HTMLImageElement | HTMLVideoElement | undefined

  /**
   * Project a snapshot onto the document: retract or set the frame
   * transparency switch, then mount the video when one is set (video wins over
 * image), otherwise the image, otherwise nothing. While a background is
 * active the sidebars and the composer keep a configurable share of their
 * own theme background (instead of going fully transparent), so their
 * content stays readable over the media.
 * @param snapshot - resolved background snapshot from ctx.background.
 */
apply(snapshot: BackgroundSnapshot): void {
  const active = snapshot.image !== '' || snapshot.video !== ''
  if (active) {
    document.body.style.setProperty(BACKGROUND_LAYER_VARIABLE, 'transparent')
    const percent = Math.round(snapshot.sidebarOpacity * 100)
    document.body.style.setProperty(
      SIDEBAR_LAYER_VARIABLE,
      `color-mix(in srgb, var(--dsw-specific-sidebar-fill) ${String(percent)}%, transparent)`,
    )
    document.body.style.setProperty(
      DETAILS_LAYER_VARIABLE,
      `color-mix(in srgb, var(--dsw-alias-bg-base) ${String(percent)}%, transparent)`,
    )
    const composerPercent = Math.round(snapshot.composerOpacity * 100)
    document.body.style.setProperty(
      COMPOSER_LAYER_VARIABLE,
      `color-mix(in srgb, var(--dsw-specific-input-major) ${String(composerPercent)}%, transparent)`,
    )
  } else {
    document.body.style.removeProperty(BACKGROUND_LAYER_VARIABLE)
    document.body.style.removeProperty(SIDEBAR_LAYER_VARIABLE)
    document.body.style.removeProperty(DETAILS_LAYER_VARIABLE)
    document.body.style.removeProperty(COMPOSER_LAYER_VARIABLE)
  }

  if (snapshot.video !== '') this.showVideo(snapshot.video)
  else if (snapshot.image !== '') this.showImage(snapshot.image)
  else this.teardown()
}

/** Retract the layer, its media, and the transparency switches. */
dispose(): void {
  this.teardown()
  document.body.style.removeProperty(BACKGROUND_LAYER_VARIABLE)
  document.body.style.removeProperty(SIDEBAR_LAYER_VARIABLE)
  document.body.style.removeProperty(DETAILS_LAYER_VARIABLE)
  document.body.style.removeProperty(COMPOSER_LAYER_VARIABLE)
}

private ensureLayer(): HTMLDivElement {
  if (this.layer !== undefined) return this.layer
  const layer = document.createElement('div')
  layer.id = 'dsh-background-layer'
  layer.setAttribute('aria-hidden', 'true')
  applyStyle(layer, LAYER_STYLE)
  // The automatic dim scrim keeps the media from clashing with foreground
  // content; it is created once and stays above any later media swaps.
  const scrim = document.createElement('div')
  scrim.setAttribute('data-dsh-scrim', '')
  applyStyle(scrim, SCRIM_STYLE)
  layer.append(scrim)
  document.body.append(layer)
  this.layer = layer
  return layer
}

  private showImage(url: string): void {
    const layer = this.ensureLayer()
    if (this.media instanceof HTMLImageElement) {
      this.media.src = url
      return
    }
    this.teardownMedia()
    const image = document.createElement('img')
    image.alt = ''
    applyStyle(image, MEDIA_STYLE)
    image.src = url
    layer.append(image)
    this.media = image
  }

  private showVideo(url: string): void {
    const layer = this.ensureLayer()
    if (this.media instanceof HTMLVideoElement) {
      if (this.media.src !== url) this.media.src = url
      return
    }
    this.teardownMedia()
    const video = document.createElement('video')
    video.autoplay = true
    video.muted = true
    video.loop = true
    video.playsInline = true
    applyStyle(video, MEDIA_STYLE)
    video.src = url
    layer.append(video)
    this.media = video
  }

  private teardownMedia(): void {
    if (this.media === undefined) return
    this.media.remove()
    this.media = undefined
  }

  private teardown(): void {
    this.teardownMedia()
    this.layer?.remove()
    this.layer = undefined
  }
}
