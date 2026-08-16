import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client';
import { BackgroundRuntime, type BackgroundSnapshot } from './background-runtime.ts';
import { type BackgroundKey } from './locales.ts';
export type { BackgroundRowComponentProps, BackgroundRowInjected } from './BackgroundRow.tsx';
export type { BackgroundRowState } from './settings-store.ts';
export type { BackgroundKey } from './locales.ts';
export type { BackgroundRuntime, BackgroundSnapshot } from './background-runtime.ts';
export type { BackgroundSettings } from '../background-settings.ts';
/** Namespace owning this feature's settings-row copy. */
export declare const SETTINGS_NS = "settings.background";
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        /** The Background settings row's copy. */
        'settings.background': BackgroundKey;
    }
}
declare module '@deepseek-ai/cordis' {
    interface Context {
        background: BackgroundRuntime;
    }
    interface Events {
        /**
         * Background state changed (image or video preference switched).
         * @param snapshot - Current immutable background snapshot.
         * @mode emit
         */
        'background/change'(snapshot: BackgroundSnapshot): void;
    }
}
/** Required services (cordis fiber inject). */
export declare const inject: string[];
/**
 * Client plugin body: provide the background service and register the
 * feature-owned Background preference row into the General section's item
 * slot (a feature owns its settings surface).
 * @param ctx - client cordis context.
 */
export declare function apply(ctx: ClientContext): void;
//# sourceMappingURL=index.d.ts.map