<script setup lang="ts">
import { onMounted, onUnmounted, watch } from "vue";

const props = withDefaults(
  defineProps<{
    open: boolean;
    title: string;
    size?: "md" | "lg";
  }>(),
  { size: "md" },
);

const emit = defineEmits<{
  close: [];
}>();

function onKeydown(e: KeyboardEvent) {
  if (e.key === "Escape" && props.open) emit("close");
}

onMounted(() => window.addEventListener("keydown", onKeydown));
onUnmounted(() => window.removeEventListener("keydown", onKeydown));

watch(
  () => props.open,
  (v) => {
    document.body.style.overflow = v ? "hidden" : "";
  },
);
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-end justify-center bg-tl-navy-950/40 p-4 sm:items-center"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tl-modal-title"
        @click.self="emit('close')"
      >
        <div
          class="w-full rounded-xl border border-tl-slate-200 bg-tl-white shadow-xl"
          :class="props.size === 'lg' ? 'max-w-2xl' : 'max-w-lg'"
          @click.stop
        >
          <div
            class="flex items-start justify-between gap-4 border-b border-tl-slate-200 px-5 py-4"
          >
            <h2
              id="tl-modal-title"
              class="text-lg font-semibold text-tl-navy-900"
            >
              {{ title }}
            </h2>
            <button
              type="button"
              class="rounded-lg p-1 text-tl-slate-500 hover:bg-tl-slate-100 hover:text-tl-navy-800"
              aria-label="Cerrar"
              @click="emit('close')"
            >
              <span class="text-xl leading-none">×</span>
            </button>
          </div>
          <div class="px-5 py-4">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
