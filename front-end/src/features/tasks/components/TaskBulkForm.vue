<script setup lang="ts">
import { ref } from "vue";
import BaseButton from "@/components/BaseButton.vue";
import BaseInput from "@/components/BaseInput.vue";
import type { TaskPayload } from "@/types/api";
import { todayLocalISODate } from "@/utils/task-dates";
import { useToastStore } from "@/stores/toastStore";

export interface BulkRow {
  _nid: number;
  title: string;
  description: string;
  due_date: string;
}

let nextRowId = 0;
function emptyRow(): BulkRow {
  return { _nid: ++nextRowId, title: "", description: "", due_date: "" };
}

const props = defineProps<{
  submitting?: boolean;
}>();

const emit = defineEmits<{
  submit: [payloads: TaskPayload[]];
  cancel: [];
}>();

const toast = useToastStore();
const minDue = todayLocalISODate();

const rows = ref<BulkRow[]>([emptyRow()]);

function addRow(): void {
  rows.value.push(emptyRow());
}

function removeRow(index: number): void {
  if (rows.value.length <= 1) return;
  rows.value.splice(index, 1);
}

function rowDueInvalid(due: string): boolean {
  return Boolean(due) && due < minDue;
}

function onSubmit(): void {
  const invalidDate = rows.value.some((r) => rowDueInvalid(r.due_date));
  if (invalidDate) {
    toast.push({
      type: "error",
      message: "Ninguna fecha límite puede ser anterior a hoy.",
    });
    return;
  }

  const payloads: TaskPayload[] = rows.value
    .map((r) => ({
      title: r.title.trim(),
      description: r.description.trim() || null,
      due_date: r.due_date || null,
    }))
    .filter((p) => p.title.length > 0);

  if (payloads.length === 0) {
    toast.push({
      type: "error",
      message: "Agrega al menos una tarea con título.",
    });
    return;
  }

  const emptyTitles = rows.value.filter((r) => !r.title.trim()).length;
  if (emptyTitles > 0) {
    toast.push({
      type: "error",
      message:
        "Completa el título en todas las filas o elimina las filas vacías.",
    });
    return;
  }

  emit("submit", payloads);
}

function reset(): void {
  rows.value = [emptyRow()];
}

defineExpose({ reset });
</script>

<template>
  <div class="flex max-h-[min(70vh,32rem)] flex-col gap-4 overflow-y-auto pr-1">
    <p class="text-sm text-tl-slate-600">
      Añade una o varias tareas; se enviarán juntas al guardar.
    </p>

    <div
      v-for="(row, index) in rows"
      :key="row._nid"
      class="rounded-lg border border-tl-slate-200 bg-tl-slate-50/50 p-4"
    >
      <div class="mb-3 flex items-center justify-between gap-2">
        <span
          class="text-xs font-semibold uppercase tracking-wide text-tl-slate-500"
        >
          Tarea {{ index + 1 }}
        </span>
        <button
          v-if="rows.length > 1"
          type="button"
          class="text-xs font-medium text-rose-700 hover:text-rose-900"
          @click="removeRow(index)"
        >
          Quitar
        </button>
      </div>
      <div class="flex flex-col gap-3">
        <BaseInput
          :id="`bulk-title-${index}`"
          v-model="row.title"
          label="Título"
          placeholder="Ej. Revisar contrato"
        />
        <div class="flex flex-col gap-1.5">
          <label
            :for="`bulk-desc-${index}`"
            class="text-sm font-medium text-tl-navy-800"
          >
            Descripción
          </label>
          <textarea
            :id="`bulk-desc-${index}`"
            v-model="row.description"
            rows="2"
            class="w-full rounded-lg border border-tl-slate-200 bg-tl-white px-3 py-2 text-sm text-tl-navy-900 shadow-sm placeholder:text-tl-slate-400 focus:border-tl-blue-500 focus:outline-none focus:ring-2 focus:ring-tl-blue-500/20"
            placeholder="Opcional"
          />
        </div>
        <div class="flex flex-col gap-1.5">
          <label
            :for="`bulk-due-${index}`"
            class="text-sm font-medium text-tl-navy-800"
          >
            Fecha límite
          </label>
          <input
            :id="`bulk-due-${index}`"
            v-model="row.due_date"
            type="date"
            :min="minDue"
            class="w-full rounded-lg border bg-tl-white px-3 py-2 text-sm text-tl-navy-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-tl-blue-500/20"
            :class="
              rowDueInvalid(row.due_date)
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                : 'border-tl-slate-200 focus:border-tl-blue-500 focus:ring-tl-blue-500/20'
            "
          />
        </div>
      </div>
    </div>

    <button
      type="button"
      class="w-full rounded-lg border border-dashed border-tl-slate-300 bg-tl-white py-2.5 text-sm font-semibold text-tl-navy-700 hover:border-tl-blue-400 hover:bg-tl-slate-50"
      @click="addRow"
    >
      + Añadir otra tarea
    </button>

    <div
      class="flex flex-col-reverse gap-2 border-t border-tl-slate-200 pt-2 sm:flex-row sm:justify-end"
    >
      <BaseButton type="button" variant="secondary" @click="emit('cancel')">
        Cancelar
      </BaseButton>
      <BaseButton type="button" :disabled="props.submitting" @click="onSubmit">
        {{ props.submitting ? "Guardando…" : "Guardar tareas" }}
      </BaseButton>
    </div>
  </div>
</template>
