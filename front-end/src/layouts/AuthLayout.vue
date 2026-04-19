<template>
  <div
    class="flex min-h-dvh flex-col bg-linear-to-b from-tl-navy-900 to-tl-navy-800 px-4 py-10"
  >
    <div class="mx-auto mb-8 flex items-center gap-2 text-tl-white">
      <div
        class="flex h-9 w-9 items-center justify-center rounded-lg bg-tl-blue-500 text-sm font-bold"
      >
        TL
      </div>
      <div>
        <p
          class="text-xs font-medium uppercase tracking-widest text-tl-slate-400"
        >
          Todo Legal
        </p>
        <p class="text-sm font-semibold">Gestión de tareas</p>
      </div>
    </div>
    <div
      class="mx-auto w-full max-w-3/4 flex-1 flex items-center justify-center"
    >
      <RouterView />
    </div>
  </div>
</template>
