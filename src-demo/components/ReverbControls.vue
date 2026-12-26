<script lang="ts" setup>
  import { type Noise, noiseTypes } from '@/types/Noise';

  import type { Settings } from '../types/Settings';

  /** Controls for every reverb parameter. */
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
    },
    { key: 'mix', label: 'Dry / Wet', help: '0 is the original sound', min: 0, max: 1, step: 0.01 }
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

  function onSlider(
    slider: SliderDefinition,
    event: CustomEvent<{ value: number | string }>
  ): void {
    const value = Number(event.detail.value);
    // The text box can hold an unfinished or out-of-range number.
    if (value >= slider.min && value <= slider.max) update({ [slider.key]: value });
  }
</script>

<template>
  <cds-grid class="controls" full-width with-row-gap>
    <cds-column sm="4" md="8" lg="16">
      <h2>Reverb</h2>
      <div class="toggles">
        <cds-toggle
          label-a="On"
          label-b="Off"
          label-text="Reverb"
          :toggled="settings.enabled"
          @cds-toggle-changed="update({ enabled: $event.detail.checked })"
        />
        <cds-toggle
          label-a="On"
          label-b="Off"
          label-text="Reverse impulse response"
          :toggled="settings.reverse"
          @cds-toggle-changed="update({ reverse: $event.detail.checked })"
        />
      </div>
    </cds-column>

    <cds-column sm="4" md="8" lg="16"><h3>Impulse response</h3></cds-column>
    <cds-column v-for="slider in impulseSliders" :key="slider.key" sm="4" md="4" lg="8">
      <cds-slider
        :value="settings[slider.key]"
        :label-text="slider.label"
        :min="slider.min"
        :max="slider.max"
        :step="slider.step"
        @cds-slider-changed="onSlider(slider, $event)"
      >
        <cds-slider-input type="number" :aria-label="slider.label" />
      </cds-slider>
      <p class="help">{{ slider.help }}</p>
    </cds-column>

    <cds-column sm="4" md="8" lg="16"><h3>Noise</h3></cds-column>
    <cds-column sm="4" md="8" lg="16">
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
    </cds-column>
    <cds-column v-for="slider in noiseSliders" :key="slider.key" sm="4" md="4" lg="8">
      <cds-slider
        :value="settings[slider.key]"
        :disabled="slider.key === 'peaks' && settings.noise === 'white'"
        :label-text="slider.label"
        :min="slider.min"
        :max="slider.max"
        :step="slider.step"
        @cds-slider-changed="onSlider(slider, $event)"
      >
        <cds-slider-input type="number" :aria-label="slider.label" />
      </cds-slider>
      <p class="help">{{ slider.help }}</p>
    </cds-column>

    <cds-column sm="4" md="8" lg="16"><h3>Filter</h3></cds-column>
    <cds-column sm="4" md="8" lg="16">
      <cds-select
        :value="settings.filterType"
        label-text="Filter type"
        helper-text="allpass keeps every frequency"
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
    </cds-column>
    <cds-column v-for="slider in filterSliders" :key="slider.key" sm="4" md="4" lg="8">
      <cds-slider
        :value="settings[slider.key]"
        :label-text="slider.label"
        :min="slider.min"
        :max="slider.max"
        :step="slider.step"
        @cds-slider-changed="onSlider(slider, $event)"
      >
        <cds-slider-input type="number" :aria-label="slider.label" />
      </cds-slider>
      <p class="help">{{ slider.help }}</p>
    </cds-column>
  </cds-grid>
</template>
