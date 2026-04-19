<script setup lang="ts">
import { useRouter } from "vue-router";
import { useAuthStore } from "@/features/auth/stores/authStore";

const auth = useAuthStore();
const router = useRouter();

async function onLogout() {
  auth.logout();
  await router.push({ name: "login" });
}
</script>

<template>
  <div class="min-h-dvh bg-tl-slate-100">
    <header class="border-b border-tl-slate-200 bg-tl-white">
      <div
        class="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4"
      >
        <div class="flex items-center gap-3">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-lg bg-tl-navy-900 text-sm font-bold text-white"
          >
            TL
          </div>
          <div>
            <p
              class="text-xs font-medium uppercase tracking-widest text-tl-slate-500"
            >
              Todo Legal
            </p>
            <p class="text-sm font-semibold text-tl-navy-900">Tareas</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <span class="hidden text-sm text-tl-slate-500 sm:inline">
            {{ auth.user?.name }}
          </span>
          <button
            type="button"
            class="rounded-lg border px-3 py-2 text-sm font-medium text-tl-navy-800 shadow-sm hover:bg-tl-slate-100 bg-red-100 border-red-200"
            @click="onLogout"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </header>
    <main class="mx-auto max-w-5xl px-4 py-8">
      <RouterView />
    </main>
  </div>
</template>
