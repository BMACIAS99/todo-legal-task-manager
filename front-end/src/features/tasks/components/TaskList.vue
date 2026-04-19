<script setup lang="ts">
import type { Task } from "@/types/api";
import BaseButton from "@/components/BaseButton.vue";
import { isTaskOverdue } from "@/utils/task-dates";

const props = withDefaults(
  defineProps<{
    tasks: Task[];
    emptyLabel?: string;
    showExpiredBadge?: boolean;
  }>(),
  {
    emptyLabel: "No hay tareas. Crea la primera con el botón «Nueva tarea».",
    showExpiredBadge: false,
  },
);

const emit = defineEmits<{
  edit: [task: Task];
  delete: [task: Task];
}>();

function formatDue(d: string | null) {
  if (!d) return "—";
  const slice = d.length >= 10 ? d.slice(0, 10) : d;
  try {
    return new Intl.DateTimeFormat("es", { dateStyle: "medium" }).format(
      new Date(slice),
    );
  } catch {
    return slice;
  }
}

function showBadge(task: Task) {
  return props.showExpiredBadge || isTaskOverdue(task);
}
</script>

<template>
  <ul
    class="divide-y divide-tl-slate-200 rounded-xl border border-tl-slate-200 bg-tl-white shadow-sm"
  >
    <li
      v-for="task in tasks"
      :key="task.id"
      class="flex flex-col gap-3 border-l-4 border-transparent px-4 py-4 sm:flex-row sm:items-start sm:justify-between"
      :class="showBadge(task) ? 'border-l-amber-600 bg-amber-50/40' : ''"
    >
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <p class="font-semibold text-tl-navy-900">
            {{ task.title }}
          </p>
          <span
            v-if="showBadge(task)"
            class="inline-flex items-center rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-900 ring-1 ring-inset ring-amber-600/20"
          >
            Vencida
          </span>
        </div>
        <p v-if="task.description" class="mt-1 text-sm text-tl-slate-500">
          {{ task.description }}
        </p>
        <p
          class="mt-2 text-xs font-medium uppercase tracking-wide text-tl-slate-400"
        >
          Vence: {{ formatDue(task.due_date) }}
        </p>
      </div>
      <div class="flex shrink-0 gap-2">
        <BaseButton
          variant="ghost"
          class="!px-3 !py-2 text-sm"
          @click="emit('edit', task)"
        >
          Editar
        </BaseButton>
        <BaseButton
          variant="danger"
          class="!px-3 !py-2 text-sm"
          @click="emit('delete', task)"
        >
          Eliminar
        </BaseButton>
      </div>
    </li>
    <li
      v-if="tasks.length === 0"
      class="px-4 py-10 text-center text-sm text-tl-slate-500"
    >
      {{ emptyLabel }}
    </li>
  </ul>
</template>
