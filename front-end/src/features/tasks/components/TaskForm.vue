<script setup lang="ts">
import { computed, ref, watch } from "vue";
import BaseButton from "@/components/BaseButton.vue";
import BaseInput from "@/components/BaseInput.vue";
import type { Task, TaskPayload } from "@/types/api";
import { todayLocalISODate } from "@/utils/task-dates";

const props = defineProps<{
  mode: "create" | "edit";
  task?: Task | null;
  submitting?: boolean;
}>();

const emit = defineEmits<{
  submit: [payload: TaskPayload];
  cancel: [];
}>();

const title = ref("");
const description = ref("");
const dueDate = ref("");

watch(
  () => props.task,
  (t) => {
    title.value = t?.title ?? "";
    description.value = t?.description ?? "";
    if (t?.due_date) {
      dueDate.value =
        t.due_date.length >= 10 ? t.due_date.slice(0, 10) : t.due_date;
    } else {
      dueDate.value = "";
    }
  },
  { immediate: true },
);

const minDueDate = computed(() => todayLocalISODate());

const dueDateInvalid = computed(
  () => Boolean(dueDate.value) && dueDate.value < minDueDate.value,
);

const canSubmit = computed(
  () => title.value.trim().length > 0 && !dueDateInvalid.value,
);

function onSubmit() {
  if (!canSubmit.value) return;
  const payload: TaskPayload = {
    title: title.value.trim(),
    description: description.value.trim() || null,
    due_date: dueDate.value || null,
  };
  emit("submit", payload);
}
</script>

<template>
  <form class="flex flex-col gap-4" @submit.prevent="onSubmit">
    <BaseInput
      id="task-title"
      v-model="title"
      label="Título"
      placeholder="Ej. Revisar contrato"
    />
    <div class="flex flex-col gap-1.5">
      <label
        for="task-description"
        class="text-sm font-medium text-tl-navy-800"
      >
        Descripción
      </label>
      <textarea
        id="task-description"
        v-model="description"
        rows="3"
        class="w-full rounded-lg border border-tl-slate-200 bg-tl-white px-3 py-2.5 text-sm text-tl-navy-900 shadow-sm placeholder:text-tl-slate-400 focus:border-tl-blue-500 focus:outline-none focus:ring-2 focus:ring-tl-blue-500/20"
        placeholder="Detalles opcionales"
      />
    </div>
    <div class="flex flex-col gap-1.5">
      <label for="task-due" class="text-sm font-medium text-tl-navy-800">
        Fecha límite
      </label>
      <input
        id="task-due"
        v-model="dueDate"
        type="date"
        :min="minDueDate"
        class="w-full rounded-lg border bg-tl-white px-3 py-2.5 text-sm text-tl-navy-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-tl-blue-500/20"
        :class="
          dueDateInvalid
            ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
            : 'border-tl-slate-200 focus:border-tl-blue-500 focus:ring-tl-blue-500/20'
        "
      />
      <p v-if="dueDateInvalid" class="text-sm text-red-600">
        La fecha límite no puede ser anterior a hoy.
      </p>
    </div>
    <div class="mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
      <BaseButton type="button" variant="secondary" @click="emit('cancel')">
        Cancelar
      </BaseButton>
      <BaseButton type="submit" :disabled="!canSubmit || submitting">
        {{
          submitting ? "Guardando…" : mode === "create" ? "Crear" : "Guardar"
        }}
      </BaseButton>
    </div>
  </form>
</template>
