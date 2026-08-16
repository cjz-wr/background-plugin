import { BACKGROUND_COMPOSER_OPACITY_FIELD, BACKGROUND_IMAGE_FIELD, BACKGROUND_SIDEBAR_OPACITY_FIELD, BACKGROUND_VIDEO_FIELD, DEFAULT_COMPOSER_OPACITY, DEFAULT_SIDEBAR_OPACITY, } from "../background-settings.js";
/** Background preference owner: holds the durable section and re-emits it. */
export class BackgroundRuntime {
    ctx;
    host;
    image = '';
    video = '';
    sidebarOpacity = DEFAULT_SIDEBAR_OPACITY;
    composerOpacity = DEFAULT_COMPOSER_OPACITY;
    revision = 0;
    snapshot;
    /**
     * @param ctx - owning context (change events are emitted on it; the scope
     * listener is released through ctx.effect on dispose).
     * @param host - durable background scope owned by the same plugin.
     */
    constructor(ctx, host) {
        this.ctx = ctx;
        this.host = host;
        this.snapshot = this.buildSnapshot();
        ctx.effect(() => host.subscribe(() => { this.adopt(); }), 'ui-background: settings scope adoption');
        this.adopt();
    }
    /**
     * Read the current immutable background snapshot.
     * @returns the current snapshot (stable reference until the next change).
     */
    getBackground() {
        return this.snapshot;
    }
    /**
     * Replace one background media URL or the sidebar opacity; empty strings
     * clear that media field. Image and video are mutually exclusive: setting
     * one clears the other, so at most one background shows at a time. Only the
     * changed fields are written through the durable scope, and every accepted
     * write emits `background/change`.
     * @param background - the fields to replace; absent fields keep their value.
     */
    update(background) {
        const wantsImage = background.image !== undefined;
        const wantsVideo = background.video !== undefined;
        const wantsOpacity = background.sidebarOpacity !== undefined;
        const wantsComposerOpacity = background.composerOpacity !== undefined;
        const image = wantsImage ? background.image : wantsVideo ? '' : this.image;
        const video = wantsVideo ? background.video : wantsImage ? '' : this.video;
        const sidebarOpacity = wantsOpacity ? background.sidebarOpacity : this.sidebarOpacity;
        const composerOpacity = wantsComposerOpacity ? background.composerOpacity : this.composerOpacity;
        if (image === this.image && video === this.video
            && sidebarOpacity === this.sidebarOpacity && composerOpacity === this.composerOpacity)
            return;
        if (image !== this.image)
            void this.host.set(BACKGROUND_IMAGE_FIELD, image);
        if (video !== this.video)
            void this.host.set(BACKGROUND_VIDEO_FIELD, video);
        if (sidebarOpacity !== this.sidebarOpacity)
            void this.host.set(BACKGROUND_SIDEBAR_OPACITY_FIELD, sidebarOpacity);
        if (composerOpacity !== this.composerOpacity)
            void this.host.set(BACKGROUND_COMPOSER_OPACITY_FIELD, composerOpacity);
        this.image = image;
        this.video = video;
        this.sidebarOpacity = sidebarOpacity;
        this.composerOpacity = composerOpacity;
        this.publish();
    }
    /** Clear the background media and reset the sidebar opacity to its default. */
    clear() {
        if (this.image === '' && this.video === '' && this.sidebarOpacity === DEFAULT_SIDEBAR_OPACITY
            && this.composerOpacity === DEFAULT_COMPOSER_OPACITY)
            return;
        void this.host.unset(BACKGROUND_IMAGE_FIELD);
        void this.host.unset(BACKGROUND_VIDEO_FIELD);
        void this.host.unset(BACKGROUND_SIDEBAR_OPACITY_FIELD);
        void this.host.unset(BACKGROUND_COMPOSER_OPACITY_FIELD);
        this.image = '';
        this.video = '';
        this.sidebarOpacity = DEFAULT_SIDEBAR_OPACITY;
        this.composerOpacity = DEFAULT_COMPOSER_OPACITY;
        this.publish();
    }
    /** Adopt the scope's accepted durable section without writing it back. */
    adopt() {
        const section = this.host.getSnapshot().value;
        if (section === undefined)
            return;
        const image = section.image ?? '';
        const video = section.video ?? '';
        const sidebarOpacity = section.sidebarOpacity ?? DEFAULT_SIDEBAR_OPACITY;
        const composerOpacity = section.composerOpacity ?? DEFAULT_COMPOSER_OPACITY;
        if (image === this.image && video === this.video && sidebarOpacity === this.sidebarOpacity
            && composerOpacity === this.composerOpacity)
            return;
        this.image = image;
        this.video = video;
        this.sidebarOpacity = sidebarOpacity;
        this.composerOpacity = composerOpacity;
        this.publish();
    }
    buildSnapshot() {
        return Object.freeze({
            image: this.image, video: this.video, sidebarOpacity: this.sidebarOpacity,
            composerOpacity: this.composerOpacity, revision: this.revision,
        });
    }
    publish() {
        this.revision += 1;
        this.snapshot = this.buildSnapshot();
        this.ctx.emit('background/change', this.snapshot);
    }
}
//# sourceMappingURL=background-runtime.js.map