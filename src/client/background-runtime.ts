/**
 * Background registry and preference owner. Reads go through
 * {@link getBackground}; preference writes only through {@link update} and
 * {@link clear}; continuous sync only through the `background/change` event.
 * The service never touches the DOM — the package's presenter consumes the
 * published snapshot.
 */
import type { Context } from '@deepseek-ai/cordis'
import type { SettingsScope } from '@deepseek-ai/dsh-client-runtime/client'
// Type-only: the ctx.settingsScope Context merge. Cross-plugin collaboration
// goes through the service, never a value import (client bundle purity gate).
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import {
  BACKGROUND_COMPOSER_OPACITY_FIELD, BACKGROUND_IMAGE_FIELD, BACKGROUND_SIDEBAR_OPACITY_FIELD,
  BACKGROUND_VIDEO_FIELD, DEFAULT_COMPOSER_OPACITY, DEFAULT_SIDEBAR_OPACITY, type BackgroundSettings,
} from '../background-settings.ts'

/** Immutable background state published on every change. */
export interface BackgroundSnapshot {
  /** Background image URL; empty means no image background. */
  image: string
  /** Background video URL; empty means no video background. Video wins over image. */
  video: string
  /** Sidebar background opacity (0-1) while a background is active. */
  sidebarOpacity: number
  /** Composer surface opacity (0-1) while a background is active. */
  composerOpacity: number
  /** Monotonic change counter. */
  revision: number
}

/** Background preference owner: holds the durable section and re-emits it. */
export class BackgroundRuntime {
  private readonly ctx: Context
  private readonly host: SettingsScope<BackgroundSettings>
  private image = ''
  private video = ''
  private sidebarOpacity = DEFAULT_SIDEBAR_OPACITY
  private composerOpacity = DEFAULT_COMPOSER_OPACITY
  private revision = 0
  private snapshot: BackgroundSnapshot

  /**
   * @param ctx - owning context (change events are emitted on it; the scope
   * listener is released through ctx.effect on dispose).
   * @param host - durable background scope owned by the same plugin.
   */
  constructor(ctx: Context, host: SettingsScope<BackgroundSettings>) {
    this.ctx = ctx
    this.host = host
    this.snapshot = this.buildSnapshot()
    ctx.effect(() => host.subscribe(() => { this.adopt() }), 'ui-background: settings scope adoption')
    this.adopt()
  }

  /**
   * Read the current immutable background snapshot.
   * @returns the current snapshot (stable reference until the next change).
   */
  getBackground(): BackgroundSnapshot {
    return this.snapshot
  }

  /**
   * Replace one background media URL or the sidebar opacity; empty strings
   * clear that media field. Image and video are mutually exclusive: setting
   * one clears the other, so at most one background shows at a time. Only the
   * changed fields are written through the durable scope, and every accepted
   * write emits `background/change`.
   * @param background - the fields to replace; absent fields keep their value.
   */
  update(background: { image?: string; video?: string; sidebarOpacity?: number; composerOpacity?: number }): void {
    const wantsImage = background.image !== undefined
    const wantsVideo = background.video !== undefined
    const wantsOpacity = background.sidebarOpacity !== undefined
    const wantsComposerOpacity = background.composerOpacity !== undefined
    const image = wantsImage ? background.image! : wantsVideo ? '' : this.image
    const video = wantsVideo ? background.video! : wantsImage ? '' : this.video
    const sidebarOpacity = wantsOpacity ? background.sidebarOpacity! : this.sidebarOpacity
    const composerOpacity = wantsComposerOpacity ? background.composerOpacity! : this.composerOpacity
    if (image === this.image && video === this.video
      && sidebarOpacity === this.sidebarOpacity && composerOpacity === this.composerOpacity) return
    if (image !== this.image) void this.host.set(BACKGROUND_IMAGE_FIELD, image)
    if (video !== this.video) void this.host.set(BACKGROUND_VIDEO_FIELD, video)
    if (sidebarOpacity !== this.sidebarOpacity) void this.host.set(BACKGROUND_SIDEBAR_OPACITY_FIELD, sidebarOpacity)
    if (composerOpacity !== this.composerOpacity) void this.host.set(BACKGROUND_COMPOSER_OPACITY_FIELD, composerOpacity)
    this.image = image
    this.video = video
    this.sidebarOpacity = sidebarOpacity
    this.composerOpacity = composerOpacity
    this.publish()
  }

  /** Clear the background media and reset the sidebar opacity to its default. */
  clear(): void {
    if (this.image === '' && this.video === '' && this.sidebarOpacity === DEFAULT_SIDEBAR_OPACITY
      && this.composerOpacity === DEFAULT_COMPOSER_OPACITY) return
    void this.host.unset(BACKGROUND_IMAGE_FIELD)
    void this.host.unset(BACKGROUND_VIDEO_FIELD)
    void this.host.unset(BACKGROUND_SIDEBAR_OPACITY_FIELD)
    void this.host.unset(BACKGROUND_COMPOSER_OPACITY_FIELD)
    this.image = ''
    this.video = ''
    this.sidebarOpacity = DEFAULT_SIDEBAR_OPACITY
    this.composerOpacity = DEFAULT_COMPOSER_OPACITY
    this.publish()
  }

  /** Adopt the scope's accepted durable section without writing it back. */
  private adopt(): void {
    const section = this.host.getSnapshot().value
    if (section === undefined) return
    const image = section.image ?? ''
    const video = section.video ?? ''
    const sidebarOpacity = section.sidebarOpacity ?? DEFAULT_SIDEBAR_OPACITY
    const composerOpacity = section.composerOpacity ?? DEFAULT_COMPOSER_OPACITY
    if (image === this.image && video === this.video && sidebarOpacity === this.sidebarOpacity
      && composerOpacity === this.composerOpacity) return
    this.image = image
    this.video = video
    this.sidebarOpacity = sidebarOpacity
    this.composerOpacity = composerOpacity
    this.publish()
  }

  private buildSnapshot(): BackgroundSnapshot {
    return Object.freeze({
      image: this.image, video: this.video, sidebarOpacity: this.sidebarOpacity,
      composerOpacity: this.composerOpacity, revision: this.revision,
    })
  }

  private publish(): void {
    this.revision += 1
    this.snapshot = this.buildSnapshot()
    this.ctx.emit('background/change', this.snapshot)
  }
}
