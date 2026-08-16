/**
 * Background plugin, browser half: provides the background service over the
 * durable `ui-background` settings section, registers the Background row into
 * the General settings section, and drives the document presenter from
 * `background/change`.
 */
import type { BoundActions } from '@deepseek-ai/dsh-client-ui-slots'
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
// Type-only: the ctx.settingsScope Context merge. Cross-plugin collaboration
// goes through the service, never a value import (client bundle purity gate).
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
// Type-only: pulls the locale plugin's Context merge (ctx.locale).
import type {} from '@deepseek-ai/dsh-client-locale/client'
import { BackgroundRow, type BackgroundRowInjected } from './BackgroundRow.tsx'
import { BackgroundRuntime, type BackgroundSnapshot } from './background-runtime.ts'
import { BackgroundPresenter } from './presenter.ts'
import { createBackgroundRowStore } from './settings-store.ts'
import { deleteLocalMedia } from './media.ts'
import { en, zh, type BackgroundKey } from './locales.ts'
import { BACKGROUND_SETTINGS_NAMESPACE, type BackgroundSettings } from '../background-settings.ts'

export type { BackgroundRowComponentProps, BackgroundRowInjected } from './BackgroundRow.tsx'
export type { BackgroundRowState } from './settings-store.ts'
export type { BackgroundKey } from './locales.ts'
export type { BackgroundRuntime, BackgroundSnapshot } from './background-runtime.ts'
export type { BackgroundSettings } from '../background-settings.ts'

/** Namespace owning this feature's settings-row copy. */
export const SETTINGS_NS = 'settings.background'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** The Background settings row's copy. */
    'settings.background': BackgroundKey
  }
}

declare module '@deepseek-ai/cordis' {
  interface Context {
    background: BackgroundRuntime
  }
  interface Events {
    /**
     * Background state changed (image or video preference switched).
     * @param snapshot - Current immutable background snapshot.
     * @mode emit
     */
    'background/change'(snapshot: BackgroundSnapshot): void
  }
}

/** Required services (cordis fiber inject). */
export const inject = ['slots', 'locale', 'settingsScope']

/**
 * Client plugin body: provide the background service and register the
 * feature-owned Background preference row into the General section's item
 * slot (a feature owns its settings surface).
 * @param ctx - client cordis context.
 */
export function apply(ctx: ClientContext): void {
  const host = ctx.settingsScope.bind<BackgroundSettings>({ namespace: BACKGROUND_SETTINGS_NAMESPACE })
  const background = new BackgroundRuntime(ctx, host)
  ctx.provide('background', background)

  ctx.effect(() => ctx.locale.register(SETTINGS_NS, { zh, en }), 'ui-background: settings row dictionaries')

  ctx.effect(() => {
    const presenter = new BackgroundPresenter()
    const off = ctx.on('background/change', (snapshot) => { presenter.apply(snapshot) })
    presenter.apply(background.getBackground())
    return () => {
      off()
      presenter.dispose()
    }
  }, 'ui-background: document presenter')

  const store = createBackgroundRowStore()
  let bound: BoundActions<typeof store> | undefined
  const sync = (snapshot: BackgroundSnapshot): void => {
    bound?.sync(snapshot.image, snapshot.video, snapshot.sidebarOpacity, snapshot.composerOpacity, snapshot.revision)
  }
  ctx.on('background/change', sync)
  const injected = (actions: BoundActions<typeof store>): BackgroundRowInjected => {
    bound = actions
    // Re-sync from the getter so no event is lost between registration and
    // first render (the store's revision guard drops stale duplicates).
    sync(background.getBackground())
    return {
      setMedia: (kind, value) => {
        const current = background.getBackground()
        // A stored file backing a replaced media is no longer referenced:
        // best-effort delete it (both the mutually-excluded other kind and a
        // same-kind swap), then let the runtime clear or overwrite the field.
        const replaced = kind === 'image' ? current.video : current.image
        if (replaced !== '') deleteLocalMedia(replaced)
        const same = kind === 'image' ? current.image : current.video
        if (same !== '' && same !== value) deleteLocalMedia(same)
        background.update(kind === 'image' ? { image: value } : { video: value })
      },
      setOpacity: (opacity) => {
        background.update({ sidebarOpacity: opacity })
      },
      setComposerOpacity: (opacity) => {
        background.update({ composerOpacity: opacity })
      },
      clear: () => {
        const current = background.getBackground()
        if (current.image !== '') deleteLocalMedia(current.image)
        if (current.video !== '') deleteLocalMedia(current.video)
        background.clear()
      },
    }
  }
  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item',
    id: 'background',
    order: 20,
    store,
    locale: SETTINGS_NS,
    inject: injected,
  }, BackgroundRow))
}
