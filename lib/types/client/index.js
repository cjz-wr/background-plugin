import { BackgroundRow } from "./BackgroundRow.js";
import { BackgroundRuntime } from "./background-runtime.js";
import { BackgroundPresenter } from "./presenter.js";
import { createBackgroundRowStore } from "./settings-store.js";
import { deleteLocalMedia } from "./media.js";
import { en, zh } from "./locales.js";
import { BACKGROUND_SETTINGS_NAMESPACE } from "../background-settings.js";
/** Namespace owning this feature's settings-row copy. */
export const SETTINGS_NS = 'settings.background';
/** Required services (cordis fiber inject). */
export const inject = ['slots', 'locale', 'settingsScope'];
/**
 * Client plugin body: provide the background service and register the
 * feature-owned Background preference row into the General section's item
 * slot (a feature owns its settings surface).
 * @param ctx - client cordis context.
 */
export function apply(ctx) {
    const host = ctx.settingsScope.bind({ namespace: BACKGROUND_SETTINGS_NAMESPACE });
    const background = new BackgroundRuntime(ctx, host);
    ctx.provide('background', background);
    ctx.effect(() => ctx.locale.register(SETTINGS_NS, { zh, en }), 'ui-background: settings row dictionaries');
    ctx.effect(() => {
        const presenter = new BackgroundPresenter();
        const off = ctx.on('background/change', (snapshot) => { presenter.apply(snapshot); });
        presenter.apply(background.getBackground());
        return () => {
            off();
            presenter.dispose();
        };
    }, 'ui-background: document presenter');
    const store = createBackgroundRowStore();
    let bound;
    const sync = (snapshot) => {
        bound?.sync(snapshot.image, snapshot.video, snapshot.sidebarOpacity, snapshot.composerOpacity, snapshot.revision);
    };
    ctx.on('background/change', sync);
    const injected = (actions) => {
        bound = actions;
        // Re-sync from the getter so no event is lost between registration and
        // first render (the store's revision guard drops stale duplicates).
        sync(background.getBackground());
        return {
            setMedia: (kind, value) => {
                const current = background.getBackground();
                // A stored file backing a replaced media is no longer referenced:
                // best-effort delete it (both the mutually-excluded other kind and a
                // same-kind swap), then let the runtime clear or overwrite the field.
                const replaced = kind === 'image' ? current.video : current.image;
                if (replaced !== '')
                    deleteLocalMedia(replaced);
                const same = kind === 'image' ? current.image : current.video;
                if (same !== '' && same !== value)
                    deleteLocalMedia(same);
                background.update(kind === 'image' ? { image: value } : { video: value });
            },
            setOpacity: (opacity) => {
                background.update({ sidebarOpacity: opacity });
            },
            setComposerOpacity: (opacity) => {
                background.update({ composerOpacity: opacity });
            },
            clear: () => {
                const current = background.getBackground();
                if (current.image !== '')
                    deleteLocalMedia(current.image);
                if (current.video !== '')
                    deleteLocalMedia(current.video);
                background.clear();
            },
        };
    };
    ctx.slots.inject('settings.general.item', () => ctx.slots.register({
        name: 'settings.general.item',
        id: 'background',
        order: 20,
        store,
        locale: SETTINGS_NS,
        inject: injected,
    }, BackgroundRow));
}
//# sourceMappingURL=index.js.map