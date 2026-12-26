<script lang="ts" setup>
  /** Slider with a number box and a help text. */
  const props = defineProps<{
    label: string;
    help: string;
    min: number;
    max: number;
    step: number;
    disabled?: boolean;
  }>();
  const value = defineModel<number>({ required: true });

  function onChange(event: CustomEvent<{ value: number | string }>): void {
    const next = Number(event.detail.value);
    // The number box can hold an unfinished or out-of-range number.
    if (next >= props.min && next <= props.max) value.value = next;
  }
</script>

<template>
  <div>
    <cds-slider
      :value="value"
      :disabled="disabled"
      :label-text="label"
      :max="max"
      :min="min"
      :step="step"
      @cds-slider-changed="onChange"
    >
      <cds-slider-input type="number" :aria-label="label" />
    </cds-slider>
    <p class="help">{{ help }}</p>
  </div>
</template>
