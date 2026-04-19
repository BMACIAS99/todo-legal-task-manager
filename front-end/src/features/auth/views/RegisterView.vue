<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import BaseButton from "@/components/BaseButton.vue";
import BaseInput from "@/components/BaseInput.vue";
import AuthPanel from "@/features/auth/components/AuthPanel.vue";
import { useAuthStore } from "@/features/auth/stores/authStore";

const auth = useAuthStore();
const router = useRouter();

const name = ref("");
const email = ref("");
const password = ref("");
const submitting = ref(false);

async function onSubmit() {
  submitting.value = true;
  try {
    await auth.register(name.value.trim(), email.value.trim(), password.value);
    if (auth.isAuthenticated) {
      await router.replace("/");
    } else {
      await router.replace({ name: "login", query: { registered: "1" } });
    }
  } catch {
    /* Errores: toast global (interceptor http) */
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <AuthPanel>
    <h1 class="text-xl font-semibold text-tl-navy-900">Crear cuenta</h1>
    <p class="mt-1 text-sm text-tl-slate-500">
      Completa tus datos para comenzar.
    </p>
    <form class="mt-6 flex flex-col gap-4" @submit.prevent="onSubmit">
      <BaseInput
        id="register-name"
        v-model="name"
        label="Nombre"
        autocomplete="name"
        placeholder="Tu nombre"
      />
      <BaseInput
        id="register-email"
        v-model="email"
        label="Correo"
        type="email"
        autocomplete="email"
      />
      <BaseInput
        id="register-password"
        v-model="password"
        label="Contraseña"
        type="password"
        autocomplete="new-password"
      />
      <BaseButton type="submit" block :disabled="submitting">
        {{ submitting ? "Creando…" : "Registrarse" }}
      </BaseButton>
    </form>
    <p class="mt-6 text-center text-sm text-tl-slate-500">
      ¿Ya tienes cuenta?
      <RouterLink
        class="font-semibold text-tl-blue-500 hover:text-tl-blue-400"
        :to="{ name: 'login' }"
      >
        Iniciar sesión
      </RouterLink>
    </p>
  </AuthPanel>
</template>
