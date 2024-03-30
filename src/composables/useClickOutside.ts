import type { Ref } from 'vue'
import { onMounted, onBeforeUnmount } from 'vue'

export default function useClickOutside(
  component: Ref<HTMLElement | null>,
  callback: () => void,
  excludeComponent: Ref<HTMLElement | null>
): void {
  // fail early if any of the required params is missing
  if (!component.value) {
    throw new Error('A target component has to be provided.')
  }

  if (!callback) {
    throw new Error('A callback has to be provided.')
  }

  const listener = (event: MouseEvent) => {
    const target = event.target as HTMLElement

    if (
      target === component.value ||
      (event.composedPath && event.composedPath().includes(component.value as EventTarget)) ||
      target === excludeComponent.value ||
      (event.composedPath && event.composedPath().includes(excludeComponent.value as EventTarget))
    ) {
      return
    }
    if (typeof callback === 'function') {
      callback()
    }
  }

  onMounted(() => {
    window.addEventListener('click', listener)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('click', listener)
  })
}
