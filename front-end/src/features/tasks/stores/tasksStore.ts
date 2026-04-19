import { ref } from "vue";
import { defineStore } from "pinia";
import * as tasksService from "@/features/tasks/services/tasksService";
import type { Task, TaskPayload, TaskSort } from "@/types/api";

export const useTasksStore = defineStore("tasks", () => {
  const tasks = ref<Task[]>([]);
  const sort = ref<TaskSort>("desc");
  const loading = ref(false);

  async function loadTasks() {
    loading.value = true;
    try {
      tasks.value = await tasksService.fetchTasks(sort.value);
    } finally {
      loading.value = false;
    }
  }

  function setSort(next: TaskSort) {
    sort.value = next;
  }

  async function createTask(payload: TaskPayload) {
    await tasksService.createTasks(payload);
    await loadTasks();
  }

  async function createTasksBulk(payloads: TaskPayload[]) {
    await tasksService.createTasks(payloads);
    await loadTasks();
  }

  async function patchTask(id: number, payload: Partial<TaskPayload>) {
    const updated = await tasksService.updateTask(id, payload);
    const i = tasks.value.findIndex((t) => t.id === id);
    if (i !== -1) tasks.value[i] = updated;
    return updated;
  }

  async function removeTask(id: number) {
    await tasksService.deleteTask(id);
    tasks.value = tasks.value.filter((t) => t.id !== id);
  }

  return {
    tasks,
    sort,
    loading,
    loadTasks,
    setSort,
    createTask,
    createTasksBulk,
    patchTask,
    removeTask,
  };
});
