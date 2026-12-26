import { onMounted, onUnmounted } from 'vue';

/**
 * Call a function on every animation frame while the component is mounted.
 *
 * @param callback - Drawing function
 */
export function useAnimationFrame(callback: () => void): void {
  let id = 0;

  function loop(): void {
    callback();
    id = requestAnimationFrame(loop);
  }

  onMounted(() => {
    id = requestAnimationFrame(loop);
  });
  onUnmounted(() => {
    cancelAnimationFrame(id);
  });
}
