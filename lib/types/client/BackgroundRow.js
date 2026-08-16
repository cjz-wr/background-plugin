import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Background preference row registered into the General section item slot: a
 * one-of-two media choice (image or video) with a URL input and a local file
 * picker. Drafts commit on blur (or Enter) so every keystroke does not write
 * the durable settings document; picking a file uploads it to the Host media
 * store and commits the served URL. Selection follows the persisted snapshot,
 * never a transient draft.
 */
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { uploadMedia } from "./media.js";
import css from './BackgroundRow.module.css';
/**
 * Render the Background row.
 * @param props - composed slot props.
 * @returns the row element tree.
 */
export function BackgroundRow({ t, setMedia, setOpacity, setComposerOpacity, clear, useStore }) {
    const state = useStore(s => s);
    const [kind, setKind] = useState(state.video !== '' ? 'video' : 'image');
    const [draft, setDraft] = useState(kind === 'video' ? state.video : state.image);
    const [pickError, setPickError] = useState(false);
    const fileInputRef = useRef(null);
    const empty = state.image === '' && state.video === '';
    const active = kind === 'video' ? state.video : state.image;
    useEffect(() => {
        setDraft(kind === 'video' ? state.video : state.image);
    }, [state.image, state.video, kind]);
    const commit = () => {
        if (draft !== active)
            setMedia(kind, draft);
    };
    const onFileChange = (event) => {
        const file = event.currentTarget.files?.[0];
        // Reset so picking the same file again re-fires the change event.
        event.currentTarget.value = '';
        if (file === undefined)
            return;
        void (async () => {
            const result = await uploadMedia(file);
            if (!result.ok) {
                setPickError(result.reason);
                return;
            }
            setPickError(false);
            setMedia(kind, result.url);
        })();
    };
    return (_jsxs("div", { className: css.group, children: [_jsx("div", { className: css.title, children: t('background.title') }), _jsxs("div", { className: css.modeRow, role: "group", "aria-label": t('background.title'), children: [_jsx("button", { type: "button", className: clsx(css.mode, kind === 'image' && css.modeActive), "aria-pressed": kind === 'image', onClick: () => { setKind('image'); }, children: t('background.image') }), _jsx("button", { type: "button", className: clsx(css.mode, kind === 'video' && css.modeActive), "aria-pressed": kind === 'video', onClick: () => { setKind('video'); }, children: t('background.video') })] }), _jsxs("label", { className: css.field, children: [_jsx("span", { className: css.fieldLabel, children: kind === 'video' ? t('background.video') : t('background.image') }), _jsx("input", { type: "url", value: draft, placeholder: kind === 'video' ? t('background.videoPlaceholder') : t('background.imagePlaceholder'), "aria-label": kind === 'video' ? t('background.video') : t('background.image'), onChange: (event) => { setDraft(event.currentTarget.value); }, onBlur: commit, onKeyDown: (event) => {
                            if (event.key === 'Enter')
                                event.currentTarget.blur();
                        } })] }), _jsxs("div", { className: css.actions, children: [_jsx("button", { type: "button", className: css.fileButton, onClick: () => { fileInputRef.current?.click(); }, children: kind === 'video' ? t('background.pickVideo') : t('background.pickImage') }), _jsx("button", { type: "button", className: css.clear, disabled: empty, onClick: clear, children: t('background.clear') })] }), _jsxs("label", { className: css.opacityRow, children: [_jsx("span", { className: css.opacityLabel, children: t('background.sidebarOpacity') }), _jsxs("span", { className: css.opacityControl, children: [_jsx("input", { type: "range", min: 0, max: 100, step: 5, value: Math.round(state.sidebarOpacity * 100), "aria-label": t('background.sidebarOpacity'), onChange: (event) => { setOpacity(Number(event.currentTarget.value) / 100); } }), _jsxs("span", { className: css.opacityValue, children: [Math.round(state.sidebarOpacity * 100), "%"] })] })] }), _jsxs("label", { className: css.opacityRow, children: [_jsx("span", { className: css.opacityLabel, children: t('background.composerOpacity') }), _jsxs("span", { className: css.opacityControl, children: [_jsx("input", { type: "range", min: 0, max: 100, step: 5, value: Math.round(state.composerOpacity * 100), "aria-label": t('background.composerOpacity'), onChange: (event) => { setComposerOpacity(Number(event.currentTarget.value) / 100); } }), _jsxs("span", { className: css.opacityValue, children: [Math.round(state.composerOpacity * 100), "%"] })] })] }), pickError === false ? null
                : _jsx("p", { role: "alert", className: css.pickError, children: t(pickError === 'too-large' ? 'background.fileTooLarge' : 'background.uploadFailed') }), _jsx("p", { className: css.hint, children: t('background.hint') }), _jsx("input", { ref: fileInputRef, type: "file", accept: kind === 'video' ? 'video/*' : 'image/*', className: css.fileInput, tabIndex: -1, "aria-hidden": "true", onChange: onFileChange })] }));
}
//# sourceMappingURL=BackgroundRow.js.map