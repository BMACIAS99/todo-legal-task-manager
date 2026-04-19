import type { Task, TaskPayload, TaskSort } from "@/types/api";
import { http } from "@/utils/http";

type TaskWithMessage = Task & { message?: string };

export async function fetchTasks(sort: TaskSort): Promise<Task[]> {
  const { data } = await http.get<Task[]>("/tasks", { params: { sort } });
  return data;
}

export async function createTasks(
  payload: TaskPayload | TaskPayload[],
): Promise<Task[]> {
  const { data } = await http.post<
    Task[] | TaskWithMessage | { tasks: Task[]; message?: string }
  >("/tasks", payload);

  if (Array.isArray(data)) return data;

  if (
    data &&
    typeof data === "object" &&
    "tasks" in data &&
    Array.isArray(data.tasks)
  ) {
    return data.tasks;
  }

  if (
    data &&
    typeof data === "object" &&
    "id" in data &&
    typeof data.id === "number"
  ) {
    const { message: _m, ...task } = data as TaskWithMessage;
    return [task as Task];
  }

  return [];
}

export async function updateTask(
  id: number,
  payload: Partial<TaskPayload>,
): Promise<Task> {
  const { data } = await http.put<TaskWithMessage>(`/tasks/${id}`, payload);
  const { message: _m, ...task } = data;
  return task as Task;
}

export async function deleteTask(id: number): Promise<void> {
  await http.delete<{ message?: string }>(`/tasks/${id}`);
}
