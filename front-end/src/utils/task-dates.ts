import type { Task } from "@/types/api";

/** transform due date string to YYYY-MM-DD format for calendar key, or return null if invalid. */
export function dueDateToCalendarKey(due: string | null): string | null {
  if (!due) return null;
  const slice = due.length >= 10 ? due.slice(0, 10) : due;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(slice)) return null;
  return slice;
}

/** format YYYY-MM-DD today in local, for comparing with due dates. */
export function todayLocalISODate(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** return true if task is overdue (due date before today). */
export function isTaskOverdue(task: Task): boolean {
  const key = dueDateToCalendarKey(task.due_date);
  if (!key) return false;
  return key < todayLocalISODate();
}
