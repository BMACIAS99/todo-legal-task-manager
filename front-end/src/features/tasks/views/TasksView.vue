<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from "vue";
import BaseButton from "@/components/BaseButton.vue";
import Modal from "@/components/Modal.vue";
import TaskBulkForm from "@/features/tasks/components/TaskBulkForm.vue";
import TaskForm from "@/features/tasks/components/TaskForm.vue";
import TaskList from "@/features/tasks/components/TaskList.vue";
import { useTasksStore } from "@/features/tasks/stores/tasksStore";
import type { Task, TaskPayload, TaskSort } from "@/types/api";
import {
  dueDateToCalendarKey,
  isTaskOverdue,
  todayLocalISODate,
} from "@/utils/task-dates";

const store = useTasksStore();

type TaskTab = "active" | "overdue";
const activeTab = ref<TaskTab>("active");

const tasksActive = computed(() =>
  store.tasks.filter((t) => !isTaskOverdue(t)),
);
const tasksOverdue = computed(() =>
  store.tasks.filter((t) => isTaskOverdue(t)),
);

const displayedTasks = computed(() =>
  activeTab.value === "active" ? tasksActive.value : tasksOverdue.value,
);

const listEmptyLabel = computed(() =>
  activeTab.value === "active"
    ? "No hay tareas activas. Las que superen su fecha límite aparecerán en «Vencidas»."
    : "No hay tareas vencidas. Aquí verás las tareas con fecha límite anterior a hoy.",
);

function duePayloadInvalid(due: string | null | undefined): boolean {
  if (!due) return false;
  const k = dueDateToCalendarKey(due);
  if (!k) return false;
  return k < todayLocalISODate();
}

const modalOpen = ref(false);
const modalMode = ref<"create" | "edit">("create");
const editing = ref<Task | null>(null);
const formSubmitting = ref(false);
const formError = ref<string | null>(null);
const deleteTarget = ref<Task | null>(null);
const deleteSubmitting = ref(false);
const bulkFormRef = ref<InstanceType<typeof TaskBulkForm> | null>(null);

onMounted(() => {
  void store.loadTasks();
});

watch(
  () => store.sort,
  () => {
    void store.loadTasks();
  },
);

function setSort(next: TaskSort) {
  store.setSort(next);
}

function openCreate() {
  modalMode.value = "create";
  editing.value = null;
  formError.value = null;
  modalOpen.value = true;
  void nextTick(() => {
    bulkFormRef.value?.reset();
  });
}

function openEdit(task: Task) {
  modalMode.value = "edit";
  editing.value = task;
  formError.value = null;
  modalOpen.value = true;
}

function closeModal() {
  modalOpen.value = false;
  editing.value = null;
}

async function onFormSubmit(payload: TaskPayload) {
  formError.value = null;
  if (duePayloadInvalid(payload.due_date ?? null)) {
    formError.value = "La fecha límite no puede ser anterior a hoy.";
    return;
  }
  formSubmitting.value = true;
  try {
    if (modalMode.value === "create") {
      await store.createTask(payload);
    } else if (editing.value) {
      await store.patchTask(editing.value.id, payload);
    }
    closeModal();
  } catch {
    /* Errores API: toast global en http */
  } finally {
    formSubmitting.value = false;
  }
}

async function onBulkSubmit(payloads: TaskPayload[]) {
  formSubmitting.value = true;
  try {
    await store.createTasksBulk(payloads);
    closeModal();
  } catch {
    /* Errores API: toast global en http */
  } finally {
    formSubmitting.value = false;
  }
}

function openDelete(task: Task) {
  deleteTarget.value = task;
}

function closeDelete() {
  deleteTarget.value = null;
}

async function confirmDelete() {
  if (!deleteTarget.value) return;
  deleteSubmitting.value = true;
  try {
    await store.removeTask(deleteTarget.value.id);
    closeDelete();
  } finally {
    deleteSubmitting.value = false;
  }
}
</script>

<template>
  <div class="space-y-6">
    <div
      class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <h1 class="text-2xl font-semibold tracking-tight text-tl-navy-900">
          Mis tareas
        </h1>
        <p class="mt-1 text-sm text-tl-slate-500">
          Ordenadas por fecha de creación.
        </p>
      </div>
      <BaseButton @click="openCreate"> Nueva tarea </BaseButton>
    </div>

    <div class="flex flex-wrap items-center gap-2">
      <span class="text-sm font-medium text-tl-slate-500">Orden:</span>
      <button
        type="button"
        class="rounded-lg px-3 py-1.5 text-sm font-semibold transition"
        :class="
          store.sort === 'desc'
            ? 'bg-tl-navy-900 text-white'
            : 'bg-tl-white text-tl-navy-800 ring-1 ring-tl-slate-200'
        "
        @click="setSort('desc')"
      >
        Recientes primero
      </button>
      <button
        type="button"
        class="rounded-lg px-3 py-1.5 text-sm font-semibold transition"
        :class="
          store.sort === 'asc'
            ? 'bg-tl-navy-900 text-white'
            : 'bg-tl-white text-tl-navy-800 ring-1 ring-tl-slate-200'
        "
        @click="setSort('asc')"
      >
        Antiguas primero
      </button>
    </div>

    <div
      v-if="!store.loading"
      class="flex flex-wrap gap-2"
      role="tablist"
      aria-label="Filtrar tareas"
    >
      <button
        type="button"
        role="tab"
        :aria-selected="activeTab === 'active'"
        class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition"
        :class="
          activeTab === 'active'
            ? 'bg-tl-navy-900 text-white shadow-sm'
            : 'bg-tl-white text-tl-navy-800 ring-1 ring-tl-slate-200 hover:bg-tl-slate-100'
        "
        @click="activeTab = 'active'"
      >
        Activas
        <span
          class="rounded-md px-1.5 py-0.5 text-xs tabular-nums"
          :class="
            activeTab === 'active'
              ? 'bg-white/15 text-white'
              : 'bg-tl-slate-100 text-tl-slate-600'
          "
        >
          {{ tasksActive.length }}
        </span>
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="activeTab === 'overdue'"
        class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition"
        :class="
          activeTab === 'overdue'
            ? 'bg-tl-navy-900 text-white shadow-sm'
            : 'bg-tl-white text-tl-navy-800 ring-1 ring-tl-slate-200 hover:bg-tl-slate-100'
        "
        @click="activeTab = 'overdue'"
      >
        Vencidas
        <span
          class="rounded-md px-1.5 py-0.5 text-xs tabular-nums"
          :class="
            activeTab === 'overdue'
              ? 'bg-white/15 text-white'
              : 'bg-amber-100 text-amber-900'
          "
        >
          {{ tasksOverdue.length }}
        </span>
      </button>
    </div>

    <p v-if="store.loading" class="text-sm text-tl-slate-500">Cargando…</p>

    <TaskList
      v-else
      :tasks="displayedTasks"
      :empty-label="listEmptyLabel"
      :show-expired-badge="activeTab === 'overdue'"
      @edit="openEdit"
      @delete="openDelete"
    />

    <Modal
      :open="modalOpen"
      :title="modalMode === 'create' ? 'Nuevas tareas' : 'Editar tarea'"
      :size="modalMode === 'create' ? 'lg' : 'md'"
      @close="closeModal"
    >
      <p v-if="formError" class="mb-3 text-sm text-red-600">
        {{ formError }}
      </p>
      <TaskBulkForm
        v-if="modalMode === 'create'"
        ref="bulkFormRef"
        :submitting="formSubmitting"
        @submit="onBulkSubmit"
        @cancel="closeModal"
      />
      <TaskForm
        v-else
        :mode="modalMode"
        :task="editing"
        :submitting="formSubmitting"
        @submit="onFormSubmit"
        @cancel="closeModal"
      />
    </Modal>

    <Modal :open="!!deleteTarget" title="Eliminar tarea" @close="closeDelete">
      <p class="text-sm text-tl-slate-600">
        ¿Seguro que deseas eliminar
        <span class="font-semibold text-tl-navy-900">{{
          deleteTarget?.title
        }}</span
        >?
      </p>
      <div class="mt-6 flex justify-end gap-2">
        <BaseButton variant="secondary" @click="closeDelete">
          Cancelar
        </BaseButton>
        <BaseButton
          variant="danger"
          :disabled="deleteSubmitting"
          @click="confirmDelete"
        >
          {{ deleteSubmitting ? "Eliminando…" : "Eliminar" }}
        </BaseButton>
      </div>
    </Modal>
  </div>
</template>
