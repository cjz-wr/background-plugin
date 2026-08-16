/**
 * Global background DOM applier: projects the BackgroundSnapshot onto the
 * document — one fixed, full-viewport layer behind the app frame showing the
 * image or video, plus the `--dsw-app-bg-layer` switch that makes the frame
 * transparent so the layer shows through. Pure DOM writes, no React
 * involvement; the presenter only ever removes what it wrote itself, so
 * foreign attributes, metadata, and inline styles survive.
 */
import type { BackgroundSnapshot } from './background-runtime.ts';
/** Body variable the app frame reads to let the background layer show through. */
export declare const BACKGROUND_LAYER_VARIABLE = "--dsw-app-bg-layer";
/** Body variable the left sidebar surfaces read for their own background share. */
export declare const SIDEBAR_LAYER_VARIABLE = "--dsw-sidebar-bg-layer";
/** Body variable the right-sidebar surface reads for its own background share. */
export declare const DETAILS_LAYER_VARIABLE = "--dsw-details-bg-layer";
/** Body variable the composer surface reads for its own background share. */
export declare const COMPOSER_LAYER_VARIABLE = "--dsw-composer-bg-layer";
/** Semi-transparent scrim over the media that keeps foreground content readable. */
export declare const BACKGROUND_SCRIM = "rgba(0, 0, 0, 0.35)";
/** Applies background snapshots to the document; one instance per plugin fiber. */
export declare class BackgroundPresenter {
    private layer;
    private media;
    /**
     * Project a snapshot onto the document: retract or set the frame
     * transparency switch, then mount the video when one is set (video wins over
   * image), otherwise the image, otherwise nothing. While a background is
   * active the sidebars and the composer keep a configurable share of their
   * own theme background (instead of going fully transparent), so their
   * content stays readable over the media.
   * @param snapshot - resolved background snapshot from ctx.background.
   */
    apply(snapshot: BackgroundSnapshot): void;
    /** Retract the layer, its media, and the transparency switches. */
    dispose(): void;
    private ensureLayer;
    private showImage;
    private showVideo;
    private teardownMedia;
    private teardown;
}
//# sourceMappingURL=presenter.d.ts.map