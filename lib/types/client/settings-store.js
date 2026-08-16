/**
 * Background row slot store: a mirror of the background service snapshot. The
 * plugin's apply-world change listener is the only writer; the row component
 * reads via props.useStore.
 */
import { defineStore } from '@deepseek-ai/dsh-client-runtime/client';
import { DEFAULT_COMPOSER_OPACITY, DEFAULT_SIDEBAR_OPACITY } from "../background-settings.js";
/**
 * Declares the Background row state and write surface.
 * @returns the store handle.
 */
export function createBackgroundRowStore() {
    return defineStore({
        init: () => ({
            image: '', video: '', sidebarOpacity: DEFAULT_SIDEBAR_OPACITY,
            composerOpacity: DEFAULT_COMPOSER_OPACITY, revision: -1,
        }),
        actions: {
            sync: (d, image, video, sidebarOpacity, composerOpacity, revision) => {
                if (revision <= d.revision)
                    return;
                d.image = image;
                d.video = video;
                d.sidebarOpacity = sidebarOpacity;
                d.composerOpacity = composerOpacity;
                d.revision = revision;
            },
        },
    });
}
//# sourceMappingURL=settings-store.js.map