<script lang="ts" setup>
  import { useTemplateRef } from 'vue';

  import { useAnimationFrame } from '../composables/useAnimationFrame';

  /** Frequency spectrum of the current sound. */
  const props = defineProps<{
    analyser?: AnalyserNode;
    /** Whether the reverb is on. Changes the color. */
    enabled: boolean;
  }>();

  const canvas = useTemplateRef<HTMLCanvasElement>('canvas');

  /** Top and bottom of the graph [dB] */
  const MAX_DB = 0;
  const MIN_DB = -100;
  /** Right end of the graph [Hz]. Higher frequencies are inaudible. */
  const MAX_FREQUENCY_HZ = 20_000;

  useAnimationFrame(() => {
    const context = canvas.value?.getContext('2d');
    if (!canvas.value || !context) return;
    // Match the drawing buffer to the displayed size, so that the labels keep their size.
    const { clientWidth: width, clientHeight: height } = canvas.value;
    const ratio = globalThis.devicePixelRatio;
    const bufferWidth = Math.round(width * ratio);
    const bufferHeight = Math.round(height * ratio);
    if (canvas.value.width !== bufferWidth || canvas.value.height !== bufferHeight) {
      canvas.value.width = bufferWidth;
      canvas.value.height = bufferHeight;
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const toY = (db: number): number => ((MAX_DB - db) / (MAX_DB - MIN_DB)) * height;

    context.fillStyle = '#161616';
    context.fillRect(0, 0, width, height);

    if (props.analyser) {
      const nyquist = props.analyser.context.sampleRate / 2;
      const data = new Float32Array(props.analyser.frequencyBinCount);
      props.analyser.getFloatFrequencyData(data);
      context.fillStyle = props.enabled ? '#4589ff' : '#42be65';
      for (let x = 0; x < width; x += 1) {
        const index = Math.floor(((x / width) * MAX_FREQUENCY_HZ * data.length) / nyquist);
        // -Infinity while silent.
        const db = Math.max(MIN_DB, data[index] ?? MIN_DB);
        context.fillRect(x, toY(db), 1, height);
      }
    }

    context.font = '12px "IBM Plex Mono", monospace';
    for (let db = MAX_DB - 20; db > MIN_DB; db -= 20) {
      context.fillStyle = '#525252';
      context.fillRect(0, toY(db), width, 1);
      context.fillStyle = '#c6c6c6';
      context.fillText(`${String(db)}dB`, 4, toY(db) - 4);
    }

    for (let frequency = 4000; frequency < MAX_FREQUENCY_HZ; frequency += 4000) {
      const x = Math.trunc((frequency / MAX_FREQUENCY_HZ) * width);
      context.fillStyle = '#525252';
      context.fillRect(x, 0, 1, height);
      context.fillStyle = '#c6c6c6';
      context.fillText(`${String(frequency / 1000)}kHz`, x + 4, 14);
    }
  });
</script>

<template>
  <canvas ref="canvas" class="graph" role="img" aria-label="Frequency spectrum" />
</template>
