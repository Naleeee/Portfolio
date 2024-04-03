import type { Ref } from 'vue';
import { onBeforeUnmount, onMounted } from 'vue';

export default function useClickOutside(
  component: Ref<HTMLElement | null>,
  callback: () => void,
  excludeComponent: Ref<HTMLElement | null>,
): void {
  if (!callback) {
    throw new Error('A callback has to be provided.');
  }

  const listener = (event: MouseEvent) => {
    const target = event.target as HTMLElement;

    if (
      target === component.value ||
      (event.composedPath && event.composedPath().includes(component.value as EventTarget)) ||
      target === excludeComponent.value ||
      (event.composedPath && event.composedPath().includes(excludeComponent.value as EventTarget))
    ) {
      return;
    }
    if (typeof callback === 'function') {
      callback();
    }
  };

  onMounted(() => {
    window.addEventListener('click', listener);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('click', listener);
  });
}
