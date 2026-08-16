/** Background settings-row dictionaries. */

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'background.title': '背景',
  'background.image': '背景图片',
  'background.imagePlaceholder': '输入图片 URL，或选择本地图片',
  'background.video': '背景视频',
  'background.videoPlaceholder': '输入视频 URL，或选择本地视频',
  'background.hint': '图片与视频二选一',
  'background.pickImage': '选择本地图片',
  'background.pickVideo': '选择本地视频',
  'background.fileTooLarge': '文件过大（超过限制），请改用 URL 或更小的文件。',
  'background.uploadFailed': '上传失败，请重试或改用 URL。',
  'background.sidebarOpacity': '侧边栏不透明度',
  'background.composerOpacity': '输入框不透明度',
  'background.clear': '清除背景',
} satisfies Record<string, string>

/** The settings namespace key union. */
export type BackgroundKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'background.title': 'Background',
  'background.image': 'Background image',
  'background.imagePlaceholder': 'Image URL, or pick a local image',
  'background.video': 'Background video',
  'background.videoPlaceholder': 'Video URL, or pick a local video',
  'background.hint': 'Pick one: image or video',
  'background.pickImage': 'Pick local image',
  'background.pickVideo': 'Pick local video',
  'background.fileTooLarge': 'File is too large. Use a URL or a smaller file.',
  'background.uploadFailed': 'Upload failed. Try again or use a URL.',
  'background.sidebarOpacity': 'Sidebar opacity',
  'background.composerOpacity': 'Composer opacity',
  'background.clear': 'Clear background',
} satisfies Record<BackgroundKey, string>
