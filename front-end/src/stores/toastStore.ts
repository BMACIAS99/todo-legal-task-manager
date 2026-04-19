import { ref } from "vue";
import { defineStore } from "pinia";

export type ToastType = "success" | "error";

export interface ToastItem {
  id: number;
  type: ToastType;
  message: string;
}

const AUTO_DISMISS_MS = 6500;

export const useToastStore = defineStore("toast", () => {
  const items = ref<ToastItem[]>([]);
  let seq = 0;
  const timers = new Map<number, ReturnType<typeof setTimeout>>();

  function dismiss(id: number): void {
    const t = timers.get(id);
    if (t) clearTimeout(t);
    timers.delete(id);
    items.value = items.value.filter((i) => i.id !== id);
  }

  function push(payload: { type: ToastType; message: string }): number {
    const id = ++seq;
    items.value.push({ id, type: payload.type, message: payload.message });
    timers.set(
      id,
      setTimeout(() => {
        dismiss(id);
      }, AUTO_DISMISS_MS),
    );
    return id;
  }

  return { items, push, dismiss };
});
