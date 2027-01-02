import { getBoolean, setBoolean } from '@/lib/storage';

const AUTOMATIC_UPDATES_STORAGE_KEY = 'astrofox.automatic-updates';
const PLAY_AUDIO_ON_LOAD_STORAGE_KEY = 'astrofox.play-audio-on-load';

/**
 * Whether the app should automatically check for updates on startup.
 * Available updates are always downloaded and installed on quit.
 * Defaults to true.
 */
export function getAutomaticUpdates(): boolean {
  return getBoolean(AUTOMATIC_UPDATES_STORAGE_KEY, true);
}

export function setAutomaticUpdates(enabled: boolean) {
  setBoolean(AUTOMATIC_UPDATES_STORAGE_KEY, enabled);
}

/** Whether audio should start playing when a file is loaded. Defaults to true. */
export function getPlayAudioOnLoad(): boolean {
  return getBoolean(PLAY_AUDIO_ON_LOAD_STORAGE_KEY, true);
}

export function setPlayAudioOnLoad(enabled: boolean) {
  setBoolean(PLAY_AUDIO_ON_LOAD_STORAGE_KEY, enabled);
}

const SHOW_TOOLTIPS_STORAGE_KEY = 'astrofox.show-tooltips';

/** Fired on window when the tooltip preference changes, so mounted tooltips update live. */
export const SHOW_TOOLTIPS_CHANGED_EVENT = 'astrofox:show-tooltips-changed';

/** Whether hover tooltips should be shown. Defaults to true. */
export function getShowTooltips(): boolean {
  return getBoolean(SHOW_TOOLTIPS_STORAGE_KEY, true);
}

export function setShowTooltips(enabled: boolean) {
  setBoolean(SHOW_TOOLTIPS_STORAGE_KEY, enabled);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(SHOW_TOOLTIPS_CHANGED_EVENT));
  }
}
