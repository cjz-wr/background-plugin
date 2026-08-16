/**
 * Background preference row registered into the General section item slot: a
 * one-of-two media choice (image or video) with a URL input and a local file
 * picker. Drafts commit on blur (or Enter) so every keystroke does not write
 * the durable settings document; picking a file uploads it to the Host media
 * store and commits the served URL. Selection follows the persisted snapshot,
 * never a transient draft.
 */
import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import clsx from 'clsx'
import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type { createBackgroundRowStore } from './settings-store.ts'
import { uploadMedia } from './media.ts'
import css from './BackgroundRow.module.css'

/** One of the two mutually exclusive background media kinds. */
export type BackgroundMediaKind = 'image' | 'video'

/** Upload failure kind shown inline: over the Host cap or anything else. */
export type BackgroundPickError = 'too-large' | 'failed'

/** Injected business face: the background writes (t rides the standard locale seat). */
export interface BackgroundRowInjected {
  /** Set one background media; setting one clears the other kind. */
  setMedia: (kind: BackgroundMediaKind, value: string) => void
  /** Set the sidebar background opacity (0-1) while a background is active. */
  setOpacity: (opacity: number) => void
  /** Set the composer surface opacity (0-1) while a background is active. */
  setComposerOpacity: (opacity: number) => void
  /** Clear both image and video backgrounds. */
  clear: () => void
}

/** Full component props: runtime share + store share + locale seat + injected face. */
export type BackgroundRowComponentProps =
  PropsRuntime<'settings.general.item'> & PropsStore<ReturnType<typeof createBackgroundRowStore>>
  & PropsLocale<'settings.background'> & BackgroundRowInjected

/**
 * Render the Background row.
 * @param props - composed slot props.
 * @returns the row element tree.
 */
export function BackgroundRow({ t, setMedia, setOpacity, setComposerOpacity, clear, useStore }: BackgroundRowComponentProps) {
  const state = useStore(s => s)
  const [kind, setKind] = useState<BackgroundMediaKind>(state.video !== '' ? 'video' : 'image')
  const [draft, setDraft] = useState(kind === 'video' ? state.video : state.image)
  const [pickError, setPickError] = useState<BackgroundPickError | false>(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const empty = state.image === '' && state.video === ''
  const active = kind === 'video' ? state.video : state.image

  useEffect(() => {
    setDraft(kind === 'video' ? state.video : state.image)
  }, [state.image, state.video, kind])

  const commit = (): void => {
    if (draft !== active) setMedia(kind, draft)
  }

  const onFileChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.currentTarget.files?.[0]
    // Reset so picking the same file again re-fires the change event.
    event.currentTarget.value = ''
    if (file === undefined) return
    void (async () => {
      const result = await uploadMedia(file)
      if (!result.ok) {
        setPickError(result.reason)
        return
      }
      setPickError(false)
      setMedia(kind, result.url)
    })()
  }

  return (
    <div className={css.group}>
      <div className={css.title}>{t('background.title')}</div>
      <div className={css.modeRow} role="group" aria-label={t('background.title')}>
        <button
          type="button"
          className={clsx(css.mode, kind === 'image' && css.modeActive)}
          aria-pressed={kind === 'image'}
          onClick={() => { setKind('image') }}
        >
          {t('background.image')}
        </button>
        <button
          type="button"
          className={clsx(css.mode, kind === 'video' && css.modeActive)}
          aria-pressed={kind === 'video'}
          onClick={() => { setKind('video') }}
        >
          {t('background.video')}
        </button>
      </div>
      <label className={css.field}>
        <span className={css.fieldLabel}>{kind === 'video' ? t('background.video') : t('background.image')}</span>
        <input
          type="url"
          value={draft}
          placeholder={kind === 'video' ? t('background.videoPlaceholder') : t('background.imagePlaceholder')}
          aria-label={kind === 'video' ? t('background.video') : t('background.image')}
          onChange={(event) => { setDraft(event.currentTarget.value) }}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === 'Enter') event.currentTarget.blur()
          }}
        />
      </label>
      <div className={css.actions}>
        <button type="button" className={css.fileButton} onClick={() => { fileInputRef.current?.click() }}>
          {kind === 'video' ? t('background.pickVideo') : t('background.pickImage')}
        </button>
        <button type="button" className={css.clear} disabled={empty} onClick={clear}>
          {t('background.clear')}
        </button>
      </div>
      <label className={css.opacityRow}>
        <span className={css.opacityLabel}>{t('background.sidebarOpacity')}</span>
        <span className={css.opacityControl}>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={Math.round(state.sidebarOpacity * 100)}
            aria-label={t('background.sidebarOpacity')}
            onChange={(event) => { setOpacity(Number(event.currentTarget.value) / 100) }}
          />
          <span className={css.opacityValue}>{Math.round(state.sidebarOpacity * 100)}%</span>
        </span>
      </label>
      <label className={css.opacityRow}>
        <span className={css.opacityLabel}>{t('background.composerOpacity')}</span>
        <span className={css.opacityControl}>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={Math.round(state.composerOpacity * 100)}
            aria-label={t('background.composerOpacity')}
            onChange={(event) => { setComposerOpacity(Number(event.currentTarget.value) / 100) }}
          />
          <span className={css.opacityValue}>{Math.round(state.composerOpacity * 100)}%</span>
        </span>
      </label>
      {pickError === false ? null
        : <p role="alert" className={css.pickError}>{t(pickError === 'too-large' ? 'background.fileTooLarge' : 'background.uploadFailed')}</p>}
      <p className={css.hint}>{t('background.hint')}</p>
      <input
        ref={fileInputRef}
        type="file"
        accept={kind === 'video' ? 'video/*' : 'image/*'}
        className={css.fileInput}
        tabIndex={-1}
        aria-hidden="true"
        onChange={onFileChange}
      />
    </div>
  )
}
