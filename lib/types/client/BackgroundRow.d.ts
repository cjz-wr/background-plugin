import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots';
import type { createBackgroundRowStore } from './settings-store.ts';
/** One of the two mutually exclusive background media kinds. */
export type BackgroundMediaKind = 'image' | 'video';
/** Upload failure kind shown inline: over the Host cap or anything else. */
export type BackgroundPickError = 'too-large' | 'failed';
/** Injected business face: the background writes (t rides the standard locale seat). */
export interface BackgroundRowInjected {
    /** Set one background media; setting one clears the other kind. */
    setMedia: (kind: BackgroundMediaKind, value: string) => void;
    /** Set the sidebar background opacity (0-1) while a background is active. */
    setOpacity: (opacity: number) => void;
    /** Set the composer surface opacity (0-1) while a background is active. */
    setComposerOpacity: (opacity: number) => void;
    /** Clear both image and video backgrounds. */
    clear: () => void;
}
/** Full component props: runtime share + store share + locale seat + injected face. */
export type BackgroundRowComponentProps = PropsRuntime<'settings.general.item'> & PropsStore<ReturnType<typeof createBackgroundRowStore>> & PropsLocale<'settings.background'> & BackgroundRowInjected;
/**
 * Render the Background row.
 * @param props - composed slot props.
 * @returns the row element tree.
 */
export declare function BackgroundRow({ t, setMedia, setOpacity, setComposerOpacity, clear, useStore }: BackgroundRowComponentProps): import("react").JSX.Element;
//# sourceMappingURL=BackgroundRow.d.ts.map