import { ReverbOptions } from '@/types/ReverbOptions';

/** Reverb parameters that the demo can change. */
export type Settings = Omit<ReverbOptions, 'once' | 'randomAlgorithm'> & {
  /** Whether the sound goes through the reverb. */
  enabled: boolean;
};

/** Initial values: the library defaults. */
export const Settings: Settings = {
  enabled: true,
  mix: ReverbOptions.mix,
  time: ReverbOptions.time,
  decay: ReverbOptions.decay,
  delay: ReverbOptions.delay,
  reverse: ReverbOptions.reverse,
  noise: ReverbOptions.noise,
  peaks: ReverbOptions.peaks,
  scale: ReverbOptions.scale,
  filterType: ReverbOptions.filterType,
  filterFreq: ReverbOptions.filterFreq,
  filterQ: ReverbOptions.filterQ
};

/** A named set of parameters. */
export type Preset = {
  id: string;
  label: string;
  settings: Partial<Settings>;
};

/**
 * Presets selectable in the demo.
 * Keep in sync with the "Presets" page in `src-docs/`.
 */
export const presets: Preset[] = [
  { id: 'default', label: 'Default', settings: {} },
  {
    id: 'large-hall',
    label: 'Large Hall',
    settings: {
      time: 8,
      decay: 6,
      mix: 0.65,
      noise: 'pink',
      filterType: 'lowpass',
      filterFreq: 6000
    }
  },
  {
    id: 'small-room',
    label: 'Small Room',
    settings: {
      time: 1,
      decay: 1,
      mix: 0.25,
      noise: 'white',
      filterType: 'highpass',
      filterFreq: 200
    }
  },
  {
    id: 'reverse',
    label: 'Reverse Reverb',
    settings: { reverse: true, time: 3, decay: 4, mix: 0.6, noise: 'blue' }
  },
  { id: 'dry', label: 'Dry Signal', settings: { enabled: false } }
];
