<script setup lang="ts">
const model = defineModel<string>({ default: '' })

defineProps<{
  id: string
  label: string
  type?: string
  autocomplete?: string
  placeholder?: string
  error?: string | null
}>()
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label
      :for="id"
      class="text-sm font-medium text-tl-navy-800"
    >
      {{ label }}
    </label>
    <input
      :id="id"
      v-model="model"
      :type="type ?? 'text'"
      :autocomplete="autocomplete"
      :placeholder="placeholder"
      :class="[
        'w-full rounded-lg border bg-tl-white px-3 py-2.5 text-sm text-tl-navy-900 shadow-sm transition placeholder:text-tl-slate-400 focus:border-tl-blue-500 focus:outline-none focus:ring-2 focus:ring-tl-blue-500/20',
        error ? 'border-red-400' : 'border-tl-slate-200',
      ]"
    />
    <p
      v-if="error"
      class="text-sm text-red-600"
    >
      {{ error }}
    </p>
  </div>
</template>
