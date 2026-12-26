<script lang="ts" setup>
  import * as THREE from 'three';
  import { onMounted, onUnmounted, useTemplateRef } from 'vue';

  import { useAnimationFrame } from '../composables/useAnimationFrame';

  /** 3D history of the frequency spectrum. */
  const props = defineProps<{
    analyser?: AnalyserNode;
    /** Whether the reverb is on. Changes the color of new lines. */
    enabled: boolean;
  }>();

  const BINS = 96;
  const MAX_LINES = 140;
  const Z_STEP = 3;
  const ASPECT_RATIO = 1024 / 320;
  const MAX_FREQUENCY_HZ = 20_000;
  const BACKGROUND = 0x16_16_16;

  const canvas = useTemplateRef<HTMLCanvasElement>('canvas');

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BACKGROUND);
  scene.fog = new THREE.Fog(BACKGROUND, 360, 900);
  const camera = new THREE.PerspectiveCamera(34, ASPECT_RATIO, 0.1, 2200);
  const grid = new THREE.GridHelper(560, 16, 0x52_52_52, 0x39_39_39);
  grid.position.y = -8;
  scene.add(grid);

  const lines: THREE.Line<THREE.BufferGeometry, THREE.LineBasicMaterial>[] = [];
  let renderer: THREE.WebGLRenderer | undefined;
  let resizeObserver: ResizeObserver | undefined;
  let timelineZ = 0;

  function removeOldest(): void {
    const line = lines.shift();
    if (!line) return;
    scene.remove(line);
    line.geometry.dispose();
    line.material.dispose();
  }

  function addLine(analyser: AnalyserNode): void {
    const data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(data);
    const nyquist = analyser.context.sampleRate / 2;
    const lastIndex = Math.floor(
      (Math.min(MAX_FREQUENCY_HZ, nyquist) / nyquist) * (data.length - 1)
    );

    const positions = new Float32Array(BINS * 3);
    for (let index = 0; index < BINS; index += 1) {
      const t = index / (BINS - 1);
      // Squared, to give more space to the low frequencies.
      const level = data[Math.floor(t * t * lastIndex)] ?? 0;
      positions.set([(t - 0.5) * 420, (level / 255) * 130 + 2, timelineZ], index * 3);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.LineBasicMaterial({
      color: props.enabled ? 0x45_89_ff : 0x42_be_65,
      transparent: true,
      opacity: 0.9
    });
    const line = new THREE.Line(geometry, material);
    scene.add(line);
    lines.push(line);
    if (lines.length > MAX_LINES) removeOldest();
    timelineZ += Z_STEP;
  }

  onMounted(() => {
    const element = canvas.value;
    if (!element) return;
    renderer = new THREE.WebGLRenderer({ canvas: element, antialias: true });
    renderer.setPixelRatio(globalThis.devicePixelRatio);
    resizeObserver = new ResizeObserver(() => {
      // CSS controls the displayed size, so only the drawing buffer is updated.
      renderer?.setSize(element.clientWidth, element.clientHeight, false);
    });
    resizeObserver.observe(element);
  });

  useAnimationFrame(() => {
    if (props.analyser?.context.state === 'running') addLine(props.analyser);
    camera.position.set(0, 120, timelineZ + 280);
    camera.lookAt(0, 44, timelineZ - 140);
    grid.position.z = timelineZ - 20;
    renderer?.render(scene, camera);
  });

  onUnmounted(() => {
    resizeObserver?.disconnect();
    while (lines.length > 0) removeOldest();
    grid.dispose();
    renderer?.dispose();
  });
</script>

<template>
  <canvas ref="canvas" class="graph" role="img" aria-label="3D history of the frequency spectrum" />
</template>
