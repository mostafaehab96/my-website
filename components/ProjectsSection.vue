<script setup>
defineProps({
  projects: Array
})
</script>

<template>
  <section>
    <h3 class="text-2xl font-bold text-slate-100 mb-8 border-b border-slate-800 pb-2">Featured Projects</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="(project, index) in projects" :key="index" class="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 hover:border-emerald-500/30 hover:bg-slate-800/50 transition duration-300">
        <a v-if="project.link" :href="project.link" target="_blank" class="block">
          <h4 class="text-lg font-semibold text-emerald-400 hover:text-emerald-300 mb-3">{{ project.title }} ↗</h4>
        </a>
        <h4 v-else class="text-lg font-semibold text-slate-200 mb-3">{{ project.title }}</h4>
        
        <p class="text-sm text-slate-400 mb-6">{{ project.description }}</p>
        <div class="flex flex-wrap gap-2 mt-auto">
          <span v-for="tech in project.tech" :key="tech" class="text-xs bg-slate-900 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded">{{ tech }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
