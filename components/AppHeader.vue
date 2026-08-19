<script setup>
defineProps({
  personal: Object,
  summary: String
})
</script>

<template>
  <header class="max-w-5xl mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center gap-12">
    <div class="flex-1 space-y-6 text-center md:text-left">
      <h1 class="text-4xl md:text-5xl font-bold text-slate-100 tracking-tight">
        {{ personal.name }}
      </h1>
      <h2 class="text-xl md:text-2xl text-emerald-400 font-medium">
        {{ personal.title }}
      </h2>
      <p class="text-lg text-slate-400">
        {{ summary }}
      </p>
      <div class="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
        <a :href="'mailto:' + personal.email" class="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-4 py-2 rounded-lg hover:bg-emerald-500/20 transition">Email Me</a>
        <a :href="'https://' + personal.github" target="_blank" class="text-slate-400 hover:text-slate-100 transition">GitHub</a>
        <a :href="'https://' + personal.linkedin" target="_blank" class="text-slate-400 hover:text-slate-100 transition">LinkedIn</a>
      </div>
    </div>
    <div class="w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl">
      <img :src="personal.photo" alt="Profile" class="w-full h-full object-cover" />
    </div>
  </header>
</template>
