<script lang="ts" setup>
  import Pause16 from '@carbon/icons/es/pause/16.js';
  import Play16 from '@carbon/icons/es/play/16.js';
  import Stop16 from '@carbon/icons/es/stop/16.js';
  import { computed, defineAsyncComponent, ref } from 'vue';

  import { type PlayerState, useReverbPlayer } from '../composables/useReverbPlayer';
  import demoAudioUrl from '../demo.flac';
  import { presets, Settings } from '../types/Settings';

  import ReverbControls from './ReverbControls.vue';
  import SpectrumGraph from './SpectrumGraph.vue';

  // Loaded on demand because three.js is large.
  const SpectrumHistory = defineAsyncComponent(() => import('./SpectrumHistory.vue'));

  const { settings, state, analyser, play, pause, stop, load } = useReverbPlayer(demoAudioUrl);

  const fileName = ref('');
  const view = ref('spectrum');
  const presetId = ref('default');

  const STATE_LABELS: Record<PlayerState, string> = {
    error: 'This sound could not be loaded.',
    loading: 'Loading…',
    paused: 'Paused',
    playing: 'Playing',
    stopped: 'Stopped'
  };
  const soundLabel = computed(() => fileName.value || 'Demo sound');

  function applyPreset(id: string): void {
    presetId.value = id;
    const preset = presets.find(item => item.id === id);
    if (preset) Object.assign(settings, Settings, preset.settings);
  }

  async function onFile(event: CustomEvent<{ addedFiles: File[] }>): Promise<void> {
    const file = event.detail.addedFiles[0];
    if (!file) return;
    fileName.value = file.name;
    await load(file);
  }
</script>

<template>
  <cds-grid class="player" full-width with-row-gap>
    <cds-column sm="4" md="8" lg="16">
      <cds-tabs :value="view" @cds-tabs-selected="view = $event.detail.item.value">
        <cds-tab id="tab-spectrum" value="spectrum" aria-controls="panel-graph">Spectrum</cds-tab>
        <cds-tab id="tab-history" value="history" aria-controls="panel-graph">3D history</cds-tab>
      </cds-tabs>
      <div id="panel-graph" role="tabpanel" :aria-labelledby="`tab-${view}`">
        <SpectrumHistory
          v-if="view === 'history'"
          :analyser="analyser"
          :enabled="settings.enabled"
        />
        <SpectrumGraph v-else :analyser="analyser" :enabled="settings.enabled" />
      </div>
    </cds-column>

    <cds-column sm="4" md="8" lg="16">
      <div class="transport">
        <cds-button v-if="state === 'playing'" data-testid="pause" @click="pause">
          Pause
          <cds-icon slot="icon" :icon="Pause16" />
        </cds-button>
        <cds-button v-else :disabled="state === 'loading'" data-testid="play" @click="play">
          Play
          <cds-icon slot="icon" :icon="Play16" />
        </cds-button>
        <cds-button
          kind="secondary"
          :disabled="state !== 'playing' && state !== 'paused'"
          data-testid="stop"
          @click="stop"
        >
          Stop
          <cds-icon slot="icon" :icon="Stop16" />
        </cds-button>
        <cds-file-uploader-button
          accept="audio/*"
          button-kind="tertiary"
          size="lg"
          @cds-file-uploader-button-changed="onFile"
        >
          Open audio file
        </cds-file-uploader-button>
        <p role="status">{{ soundLabel }}: {{ STATE_LABELS[state] }}</p>
      </div>
      <p class="help">
        The file is played in your browser and is not uploaded. The demo sound is the drum part of
        <cds-link href="https://soundcloud.com/logue256/autumn-wind" target="_blank">
          Autumn Wind </cds-link
        >.
      </p>
    </cds-column>

    <cds-column sm="4" md="8" lg="16">
      <cds-select
        :value="presetId"
        label-text="Preset"
        @cds-select-selected="applyPreset($event.detail.value)"
      >
        <cds-select-item
          v-for="preset in presets"
          :key="preset.id"
          :value="preset.id"
          :selected="preset.id === presetId"
        >
          {{ preset.label }}
        </cds-select-item>
      </cds-select>
    </cds-column>
  </cds-grid>

  <ReverbControls :settings="settings" @update="Object.assign(settings, $event)" />
</template>
