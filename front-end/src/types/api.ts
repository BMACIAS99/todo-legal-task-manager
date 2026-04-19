export interface User {
  id: number;
  name: string;
  email: string;
}

export interface LoginResponse {
  access_token: string;
  user: User;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  due_date: string | null;
  created_at?: string;
}

export type TaskSort = "asc" | "desc";

export interface TaskPayload {
  title: string;
  description?: string | null;
  due_date?: string | null;
}
