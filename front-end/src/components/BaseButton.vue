<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    type?: 'button' | 'submit' | 'reset'
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    block?: boolean
    disabled?: boolean
  }>(),
  { type: 'button', variant: 'primary', block: false, disabled: false },
)
</script>

<template>
  <button
    :type="props.type"
    :disabled="props.disabled"
    :class="[
      'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
      props.block ? 'w-full' : '',
      props.variant === 'primary' &&
        'bg-tl-blue-500 text-white hover:bg-tl-blue-400 focus-visible:outline-tl-blue-500',
      props.variant === 'secondary' &&
        'border border-tl-slate-200 bg-tl-white text-tl-navy-800 shadow-sm hover:bg-tl-slate-100 focus-visible:outline-tl-navy-600',
      props.variant === 'ghost' &&
        'bg-transparent text-tl-navy-700 hover:bg-tl-slate-100 focus-visible:outline-tl-navy-600',
      props.variant === 'danger' &&
        'bg-red-600 text-white hover:bg-red-500 focus-visible:outline-red-600',
    ]"
  >
    <slot />
  </button>
</template>
