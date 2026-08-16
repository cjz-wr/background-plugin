/**
 * Background row slot store: a mirror of the background service snapshot. The
 * plugin's apply-world change listener is the only writer; the row component
 * reads via props.useStore.
 */
import { defineStore, type EngineStoreHandle } from '@deepseek-ai/dsh-client-runtime/client'
import { DEFAULT_COMPOSER_OPACITY, DEFAULT_SIDEBAR_OPACITY } from '../background-settings.ts'

/** Store state mirrored from the background snapshot. */
export interface BackgroundRowState {
  /** Background image URL ('' = none). */
  image: string
  /** Background video URL ('' = none). */
  video: string
  /** Sidebar background opacity (0-1) while a background is active. */
  sidebarOpacity: number
  /** Composer surface opacity (0-1) while a background is active. */
  composerOpacity: number
  /** Service revision; -1 until first sync so revision 0 lands as a change. */
  revision: number
}

/** Declared action shape giving the exported factory a stable return type. */
type BackgroundRowActions = {
  sync: (draft: BackgroundRowState, image: string, video: string, sidebarOpacity: number, composerOpacity: number, revision: number) => void
}

/**
 * Declares the Background row state and write surface.
 * @returns the store handle.
 */
export function createBackgroundRowStore(): EngineStoreHandle<BackgroundRowState, BackgroundRowActions> {
  return defineStore({
    init: (): BackgroundRowState => ({
      image: '', video: '', sidebarOpacity: DEFAULT_SIDEBAR_OPACITY,
      composerOpacity: DEFAULT_COMPOSER_OPACITY, revision: -1,
    }),
    actions: {
      sync: (d, image: string, video: string, sidebarOpacity: number, composerOpacity: number, revision: number) => {
        if (revision <= d.revision) return
        d.image = image
        d.video = video
        d.sidebarOpacity = sidebarOpacity
        d.composerOpacity = composerOpacity
        d.revision = revision
      },
    },
  })
}
