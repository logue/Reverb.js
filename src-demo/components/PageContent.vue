<script lang="ts" setup>
  import Pause16 from '@carbon/icons/es/pause/16.js';
  import Play16 from '@carbon/icons/es/play/16.js';
  import Reset16 from '@carbon/icons/es/reset/16.js';
  import Stop16 from '@carbon/icons/es/stop/16.js';
  import { computed, defineAsyncComponent, ref, watch } from 'vue';

  import { type PlayerState, useReverbPlayer } from '../composables/useReverbPlayer';
  import demoAudioUrl from '../demo.flac';
  import { presets, Settings } from '../types/Settings';

  import ReverbControls from './ReverbControls.vue';
  import SpectrumGraph from './SpectrumGraph.vue';

  // Loaded on demand because three.js is large.
  const SpectrumHistory = defineAsyncComponent(() => import('./SpectrumHistory.vue'));

  const { settings, state, analyser, play, pause, stop, load, reset } =
    useReverbPlayer(demoAudioUrl);

  /**
   * Carbon compares these with the file one by one, so a wildcard such as `audio/*` rejects every
   * file. MIME types also cover uppercase extensions, and extensions cover files without a type.
   */
  const ACCEPTED_TYPES = [
    'audio/mpeg .mp3',
    'audio/mp4 audio/x-m4a .m4a',
    'audio/aac audio/x-aac .aac',
    'audio/wav audio/x-wav audio/vnd.wave .wav',
    'audio/flac audio/x-flac .flac',
    'audio/ogg .ogg .oga',
    'audio/opus .opus',
    'audio/webm video/webm .webm'
  ].join(' ');

  /** Name of the opened file. Empty while the demo sound is used. */
  const fileName = ref('');
  /** Whether the last chosen file was of an unsupported type. */
  const rejected = ref(false);
  const panel = ref('settings');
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

  watch(state, () => {
    rejected.value = false;
  });

  function applyPreset(id: string): void {
    presetId.value = id;
    const preset = presets.find(item => item.id === id);
    if (preset) Object.assign(settings, Settings, preset.settings);
  }

  async function onFile(event: CustomEvent<{ addedFiles: File[] }>): Promise<void> {
    const file = event.detail.addedFiles[0];
    // Carbon leaves out files that do not match `accept`.
    rejected.value = !file;
    if (!file) return;
    fileName.value = file.name;
    await load(file);
  }

  function onReset(): void {
    fileName.value = '';
    rejected.value = false;
    reset();
  }
</script>

<template>
  <cds-grid class="player" full-width with-row-gap>
    <cds-column lg="8" md="4" sm="4">
      <div class="transport">
        <cds-button v-if="state === 'playing'" data-testid="pause" @click="pause">
          Pause
          <cds-icon slot="icon" :icon="Pause16" />
        </cds-button>
        <cds-button
          v-else
          :disabled="state === 'loading' || (state === 'error' && fileName !== '')"
          data-testid="play"
          @click="play"
        >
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
        <cds-toggle
          :toggled="settings.enabled"
          label-a="On"
          label-b="Off"
          label-text="Reverb"
          @cds-toggle-changed="settings.enabled = $event.detail.checked"
        />
      </div>
      <div class="status" role="status">
        <cds-callout-notification
          :title="soundLabel"
          :kind="rejected || state === 'error' ? 'warning' : 'info'"
          :subtitle="rejected ? 'This file type is not supported.' : STATE_LABELS[state]"
          low-contrast
        />
      </div>

      <cds-tabs :value="panel" @cds-tabs-selected="panel = $event.detail.item.value">
        <cds-tab id="tab-settings" value="settings" aria-controls="panel-settings">
          Settings
        </cds-tab>
        <cds-tab id="tab-file" value="file" aria-controls="panel-file">Audio file</cds-tab>
      </cds-tabs>
      <div
        v-show="panel === 'settings'"
        id="panel-settings"
        class="fields panel"
        role="tabpanel"
        aria-labelledby="tab-settings"
      >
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
        <ReverbControls :settings="settings" @update="Object.assign(settings, $event)" />
      </div>
      <div
        v-show="panel === 'file'"
        id="panel-file"
        class="panel"
        role="tabpanel"
        aria-labelledby="tab-file"
      >
        <p id="file-help" class="help">
          Try the reverb with your own sound (MP3, M4A, AAC, WAV, FLAC, Ogg, Opus, or WebM). The
          file is played in your browser and is not uploaded. The demo sound is the drum part of
          <cds-link href="https://soundcloud.com/logue256/autumn-wind" target="_blank">
            Autumn Wind </cds-link
          >.
        </p>
        <div class="transport file-actions">
          <cds-file-uploader-button
            :accept="ACCEPTED_TYPES"
            :disabled="state === 'loading'"
            button-kind="tertiary"
            size="lg"
            aria-describedby="file-help"
            @cds-file-uploader-button-changed="onFile"
          >
            Open audio file
          </cds-file-uploader-button>
          <cds-button
            :disabled="!fileName || state === 'loading'"
            kind="ghost"
            data-testid="reset"
            @click="onReset"
          >
            Reset to demo sound
            <cds-icon slot="icon" :icon="Reset16" />
          </cds-button>
        </div>
      </div>
    </cds-column>

    <cds-column class="visualizer" lg="8" md="4" sm="4">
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
  </cds-grid>
</template>
