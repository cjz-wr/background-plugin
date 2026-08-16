/**
 * Background registry and preference owner. Reads go through
 * {@link getBackground}; preference writes only through {@link update} and
 * {@link clear}; continuous sync only through the `background/change` event.
 * The service never touches the DOM — the package's presenter consumes the
 * published snapshot.
 */
import type { Context } from '@deepseek-ai/cordis';
import type { SettingsScope } from '@deepseek-ai/dsh-client-runtime/client';
import { type BackgroundSettings } from '../background-settings.ts';
/** Immutable background state published on every change. */
export interface BackgroundSnapshot {
    /** Background image URL; empty means no image background. */
    image: string;
    /** Background video URL; empty means no video background. Video wins over image. */
    video: string;
    /** Sidebar background opacity (0-1) while a background is active. */
    sidebarOpacity: number;
    /** Composer surface opacity (0-1) while a background is active. */
    composerOpacity: number;
    /** Monotonic change counter. */
    revision: number;
}
/** Background preference owner: holds the durable section and re-emits it. */
export declare class BackgroundRuntime {
    private readonly ctx;
    private readonly host;
    private image;
    private video;
    private sidebarOpacity;
    private composerOpacity;
    private revision;
    private snapshot;
    /**
     * @param ctx - owning context (change events are emitted on it; the scope
     * listener is released through ctx.effect on dispose).
     * @param host - durable background scope owned by the same plugin.
     */
    constructor(ctx: Context, host: SettingsScope<BackgroundSettings>);
    /**
     * Read the current immutable background snapshot.
     * @returns the current snapshot (stable reference until the next change).
     */
    getBackground(): BackgroundSnapshot;
    /**
     * Replace one background media URL or the sidebar opacity; empty strings
     * clear that media field. Image and video are mutually exclusive: setting
     * one clears the other, so at most one background shows at a time. Only the
     * changed fields are written through the durable scope, and every accepted
     * write emits `background/change`.
     * @param background - the fields to replace; absent fields keep their value.
     */
    update(background: {
        image?: string;
        video?: string;
        sidebarOpacity?: number;
        composerOpacity?: number;
    }): void;
    /** Clear the background media and reset the sidebar opacity to its default. */
    clear(): void;
    /** Adopt the scope's accepted durable section without writing it back. */
    private adopt;
    private buildSnapshot;
    private publish;
}
//# sourceMappingURL=background-runtime.d.ts.map