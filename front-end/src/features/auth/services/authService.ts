import type { LoginResponse, User } from '@/types/api'
import { http } from '@/utils/http'

export interface RegisterBody {
  name: string
  email: string
  password: string
}

export interface LoginBody {
  email: string
  password: string
}

export type RegisterResponse =
  | LoginResponse
  | { message?: string; access_token?: string; user?: User }

export async function login(body: LoginBody): Promise<LoginResponse> {
  const { data } = await http.post<LoginResponse>('/auth/login', body)
  return data
}

export async function register(body: RegisterBody): Promise<RegisterResponse> {
  const { data } = await http.post<RegisterResponse>('/auth/register', body)
  return data
}
