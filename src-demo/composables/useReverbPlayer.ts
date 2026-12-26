import { onUnmounted, reactive, type Ref, ref, shallowRef, watch } from 'vue';

// rslint-disable-next-line import/no-relative-parent-imports -- src-demo/ sits outside src/.
import { Settings } from '../types/Settings';

import Reverb from '@/index';

/** Playback state. `loading` covers fetching and decoding. */
export type PlayerState = 'error' | 'loading' | 'paused' | 'playing' | 'stopped';

/** Return value of {@link useReverbPlayer}. */
export type ReverbPlayer = {
  settings: Settings;
  state: Readonly<Ref<PlayerState>>;
  /** Analyser at the end of the chain. Undefined until the first playback. */
  analyser: Readonly<Ref<AnalyserNode | undefined>>;
  play: () => Promise<void>;
  pause: () => Promise<void>;
  stop: () => void;
  load: (file: File) => Promise<void>;
  /** Stop and go back to the default sound. */
  reset: () => void;
};

/** Wait before applying changes: most of them rebuild the impulse response, which is slow. */
const APPLY_DELAY_MS = 150;

/** Pass one changed parameter to the reverb. */
function applySetting(reverb: Reverb, key: keyof Settings, settings: Settings): void {
  switch (key) {
    case 'enabled': {
      // Handled by reconnecting the source.
      break;
    }
    case 'noise': {
      reverb.setNoise(settings.noise);
      break;
    }
    case 'reverse': {
      reverb.reverse(settings.reverse);
      break;
    }
    case 'filterType': {
      reverb.filterType(settings.filterType);
      break;
    }
    default: {
      reverb[key](settings[key]);
    }
  }
}

/**
 * Loops a sound through the reverb and keeps the reverb in sync with `settings`.
 *
 * @param defaultUrl - Sound played until a local file is loaded.
 */
export function useReverbPlayer(defaultUrl: string): ReverbPlayer {
  const settings = reactive<Settings>({ ...Settings });
  const state = ref<PlayerState>('stopped');
  const analyser = shallowRef<AnalyserNode>();

  let context: AudioContext | undefined;
  let reverb: Reverb | undefined;
  let source: AudioBufferSourceNode | undefined;
  let buffer: AudioBuffer | undefined;
  let applied: Settings = { ...settings };
  let timer: ReturnType<typeof setTimeout> | undefined;

  /** Browsers only allow audio after a user gesture, so the context is created on demand. */
  function getContext(): AudioContext {
    context ??= new AudioContext();
    if (!analyser.value) {
      const node = context.createAnalyser();
      node.fftSize = 2048;
      node.connect(context.destination);
      analyser.value = node;
    }
    return context;
  }

  function getReverb(): Reverb {
    if (!reverb) {
      const { enabled: _enabled, ...options } = settings;
      reverb = new Reverb(getContext(), options);
      applied = { ...settings };
    }
    return reverb;
  }

  function connect(): void {
    if (!source || !analyser.value) return;
    source.disconnect();
    if (settings.enabled) {
      getReverb().connect(source).connect(analyser.value);
    } else {
      source.connect(analyser.value);
    }
  }

  function applyChanges(): void {
    if (!reverb) return;
    for (const key of Object.keys(settings) as (keyof Settings)[]) {
      if (settings[key] !== applied[key]) applySetting(reverb, key, settings);
    }
    applied = { ...settings };
  }

  function stop(): void {
    source?.stop();
    source?.disconnect();
    source = undefined;
    if (state.value !== 'error') state.value = 'stopped';
  }

  /** Decode a sound. Returns false when that failed. */
  async function decode(getData: () => Promise<ArrayBuffer>): Promise<boolean> {
    stop();
    state.value = 'loading';
    try {
      buffer = await getContext().decodeAudioData(await getData());
      state.value = 'stopped';
      return true;
    } catch (error) {
      console.error('[Reverb.js Demo]', error);
      state.value = 'error';
      return false;
    }
  }

  async function play(): Promise<void> {
    const audioContext = getContext();
    // Resume first, while the browser still counts this as a user gesture.
    await audioContext.resume();

    if (!source) {
      if (
        !buffer &&
        !(await decode(async () => {
          const response = await fetch(defaultUrl);
          if (!response.ok) throw new Error(`Failed to load the sound: ${String(response.status)}`);
          return await response.arrayBuffer();
        }))
      ) {
        return;
      }
      source = audioContext.createBufferSource();
      source.buffer = buffer ?? null; // eslint-disable-line unicorn/no-null -- Web Audio API.
      source.loop = true;
      connect();
      source.start();
    }
    state.value = 'playing';
  }

  async function pause(): Promise<void> {
    await context?.suspend();
    state.value = 'paused';
  }

  async function load(file: File): Promise<void> {
    buffer = undefined;
    await decode(async () => await file.arrayBuffer());
  }

  function reset(): void {
    stop();
    buffer = undefined;
    state.value = 'stopped';
  }

  watch(() => settings.enabled, connect);
  watch(settings, () => {
    clearTimeout(timer);
    timer = setTimeout(applyChanges, APPLY_DELAY_MS);
  });

  onUnmounted(() => {
    clearTimeout(timer);
    stop();
    void context?.close();
  });

  return { settings, state, analyser, play, pause, stop, load, reset };
}
