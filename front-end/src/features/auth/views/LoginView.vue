<script setup lang="ts">
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import BaseButton from "@/components/BaseButton.vue";
import BaseInput from "@/components/BaseInput.vue";
import AuthPanel from "@/features/auth/components/AuthPanel.vue";
import { useAuthStore } from "@/features/auth/stores/authStore";

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const email = ref("");
const password = ref("");
const submitting = ref(false);

async function onSubmit() {
  submitting.value = true;
  try {
    await auth.login(email.value.trim(), password.value);
    const redirect =
      typeof route.query.redirect === "string" ? route.query.redirect : "/";
    await router.replace(redirect);
  } catch {
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <AuthPanel>
    <h1 class="text-xl font-semibold text-tl-navy-900">Iniciar sesión</h1>
    <p class="mt-1 text-sm text-tl-slate-500">
      Accede con tu cuenta corporativa.
    </p>
    <p
      v-if="route.query.registered === '1'"
      class="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900"
    >
      Registro completado. Inicia sesión con tu correo y contraseña.
    </p>
    <form class="mt-6 flex flex-col gap-4" @submit.prevent="onSubmit">
      <BaseInput
        id="login-email"
        v-model="email"
        label="Correo"
        type="email"
        autocomplete="email"
        placeholder="nombre@gmail.com"
      />
      <BaseInput
        id="login-password"
        v-model="password"
        label="Contraseña"
        type="password"
        autocomplete="current-password"
      />
      <BaseButton type="submit" block :disabled="submitting">
        {{ submitting ? "Entrando…" : "Entrar" }}
      </BaseButton>
    </form>
    <p class="mt-6 text-center text-sm text-tl-slate-500">
      ¿No tienes cuenta?
      <RouterLink
        class="font-semibold text-tl-blue-500 hover:text-tl-blue-400"
        :to="{ name: 'register' }"
      >
        Registrarse
      </RouterLink>
    </p>
  </AuthPanel>
</template>
