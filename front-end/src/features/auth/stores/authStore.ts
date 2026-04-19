import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import * as authService from '@/features/auth/services/authService'
import type { User } from '@/types/api'
import {
  clearAuthStorage,
  getStoredUserJson,
  getToken,
  setStoredUserJson,
  setToken,
} from '@/utils/token-storage'

function parseUser(json: string | null): User | null {
  if (!json) return null
  try {
    return JSON.parse(json) as User
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(getToken())
  const user = ref<User | null>(parseUser(getStoredUserJson()))

  const isAuthenticated = computed(() => Boolean(token.value))

  function persistSession(accessToken: string, u: User) {
    token.value = accessToken
    user.value = u
    setToken(accessToken)
    setStoredUserJson(JSON.stringify(u))
  }

  async function login(email: string, password: string) {
    const res = await authService.login({ email, password })
    persistSession(res.access_token, res.user)
  }

  async function register(name: string, email: string, password: string) {
    const res = await authService.register({ name, email, password })
    if ('access_token' in res && res.access_token && res.user) {
      persistSession(res.access_token, res.user)
    }
  }

  function logout() {
    token.value = null
    user.value = null
    clearAuthStorage()
  }

  return {
    token,
    user,
    isAuthenticated,
    login,
    register,
    logout,
  }
})
