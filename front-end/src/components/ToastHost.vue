<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useToastStore } from "@/stores/toastStore";

const toast = useToastStore();
const { items } = storeToRefs(toast);
</script>

<template>
  <div
    class="pointer-events-none fixed bottom-0 right-0 z-100 flex max-w-full flex-col gap-2 p-4 sm:max-w-md"
    aria-live="polite"
    aria-atomic="true"
  >
    <TransitionGroup name="toast">
      <div
        v-for="t in items"
        :key="t.id"
        class="pointer-events-auto flex gap-3 rounded-lg border px-4 py-3 shadow-lg backdrop-blur-sm"
        :class="
          t.type === 'success'
            ? 'border-emerald-200/80 bg-emerald-50/95 text-emerald-950'
            : 'border-rose-200/80 bg-rose-50/95 text-rose-950'
        "
        role="status"
      >
        <span
          class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
          :class="t.type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'"
        >
          {{ t.type === "success" ? "✓" : "!" }}
        </span>
        <p class="min-w-0 flex-1 whitespace-pre-line text-sm leading-snug">
          {{ t.message }}
        </p>
        <button
          type="button"
          class="shrink-0 rounded-md p-1 text-sm opacity-60 hover:bg-black/5 hover:opacity-100"
          aria-label="Cerrar"
          @click="toast.dismiss(t.id)"
        >
          ×
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.22s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
.toast-move {
  transition: transform 0.22s ease;
}
</style>
