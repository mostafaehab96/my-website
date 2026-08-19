<script setup>
defineProps({
  certifications: Array,
  education: Array
})
</script>

<template>
  <section class="grid grid-cols-1 md:grid-cols-2 gap-12">
    <div>
      <h3 class="text-2xl font-bold text-slate-100 mb-8 border-b border-slate-800 pb-2">Certifications</h3>
      <ul class="space-y-4 text-slate-400">
        <li v-for="(cert, index) in certifications" :key="index" class="flex items-start gap-3">
          <span class="text-emerald-400 mt-1">▹</span>
          <a v-if="cert.link" :href="cert.link" target="_blank" class="text-sm hover:text-emerald-400 transition">{{ cert.name }} ↗</a>
          <span v-else class="text-sm">{{ cert.name }}</span>
        </li>
      </ul>
    </div>
    <div>
      <h3 class="text-2xl font-bold text-slate-100 mb-8 border-b border-slate-800 pb-2">Education</h3>
      <div v-for="(edu, index) in education" :key="index" class="mb-4">
        <h4 class="text-lg font-medium text-slate-200">{{ edu.degree }}</h4>
        <p class="text-sm text-slate-400">{{ edu.institution }} • {{ edu.year }}</p>
      </div>
    </div>
  </section>
</template>
