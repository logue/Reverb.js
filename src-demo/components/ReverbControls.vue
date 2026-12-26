<script lang="ts" setup>
  import { type Noise, noiseTypes } from '@/types/Noise';

  import type { Settings } from '../types/Settings';

  import SettingSlider from './SettingSlider.vue';

  /** Controls for every reverb parameter except on/off. */
  defineProps<{ settings: Settings }>();
  const emit = defineEmits<{ update: [changes: Partial<Settings>] }>();

  type NumberKey = {
    [K in keyof Settings]: Settings[K] extends number ? K : never;
  }[keyof Settings];

  type SliderDefinition = {
    key: NumberKey;
    label: string;
    help: string;
    min: number;
    max: number;
    step: number;
  };

  const impulseSliders: SliderDefinition[] = [
    { key: 'time', label: 'Time (s)', help: 'Room size', min: 1, max: 50, step: 1 },
    { key: 'decay', label: 'Decay', help: 'How fast the echo fades', min: 0, max: 100, step: 0.1 },
    {
      key: 'delay',
      label: 'Delay (s)',
      help: 'Silence before the echo. Keep it shorter than Time.',
      min: 0,
      max: 5,
      step: 0.01
    }
  ];
  const noiseSliders: SliderDefinition[] = [
    { key: 'peaks', label: 'Peaks', help: 'Not used by white noise', min: 1, max: 32, step: 1 },
    { key: 'scale', label: 'Scale', help: 'Noise amplitude', min: 0.1, max: 4, step: 0.1 }
  ];
  const filterSliders: SliderDefinition[] = [
    {
      key: 'filterFreq',
      label: 'Frequency (Hz)',
      help: 'Cutoff or center frequency',
      min: 20,
      max: 20_000,
      step: 10
    },
    { key: 'filterQ', label: 'Q', help: 'Sharpness', min: 0, max: 10, step: 0.1 }
  ];

  const filterTypes: BiquadFilterType[] = [
    'allpass',
    'bandpass',
    'highpass',
    'highshelf',
    'lowpass',
    'lowshelf',
    'notch',
    'peaking'
  ];

  function update(changes: Partial<Settings>): void {
    emit('update', changes);
  }
</script>

<template>
  <SettingSlider
    :max="1"
    :min="0"
    :model-value="settings.mix"
    :step="0.01"
    help="0 is the original sound"
    label="Dry / Wet"
    @update:model-value="update({ mix: $event })"
  />

  <cds-accordion>
    <cds-accordion-item title="Impulse response" open>
      <div class="fields">
        <SettingSlider
          v-for="{ key, ...slider } in impulseSliders"
          v-bind="slider"
          :key="key"
          :model-value="settings[key]"
          @update:model-value="update({ [key]: $event })"
        />
        <cds-toggle
          :toggled="settings.reverse"
          label-a="On"
          label-b="Off"
          label-text="Reverse"
          @cds-toggle-changed="update({ reverse: $event.detail.checked })"
        />
      </div>
    </cds-accordion-item>

    <cds-accordion-item title="Noise">
      <div class="fields">
        <cds-select
          :value="settings.noise"
          label-text="Noise type"
          @cds-select-selected="update({ noise: $event.detail.value as Noise })"
        >
          <cds-select-item
            v-for="noise in noiseTypes"
            :key="noise"
            :value="noise"
            :selected="noise === settings.noise"
          >
            {{ noise }}
          </cds-select-item>
        </cds-select>
        <SettingSlider
          v-for="{ key, ...slider } in noiseSliders"
          v-bind="slider"
          :key="key"
          :disabled="key === 'peaks' && settings.noise === 'white'"
          :model-value="settings[key]"
          @update:model-value="update({ [key]: $event })"
        />
      </div>
    </cds-accordion-item>

    <cds-accordion-item title="Filter">
      <div class="fields">
        <cds-select
          :value="settings.filterType"
          helper-text="allpass keeps every frequency"
          label-text="Filter type"
          @cds-select-selected="update({ filterType: $event.detail.value as BiquadFilterType })"
        >
          <cds-select-item
            v-for="type in filterTypes"
            :key="type"
            :value="type"
            :selected="type === settings.filterType"
          >
            {{ type }}
          </cds-select-item>
        </cds-select>
        <SettingSlider
          v-for="{ key, ...slider } in filterSliders"
          v-bind="slider"
          :key="key"
          :model-value="settings[key]"
          @update:model-value="update({ [key]: $event })"
        />
      </div>
    </cds-accordion-item>
  </cds-accordion>
</template>
