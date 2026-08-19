<script setup>
defineProps({
  experience: Array
})
</script>

<template>
  <section>
    <h3 class="text-2xl font-bold text-slate-100 mb-8 border-b border-slate-800 pb-2">Experience</h3>
    <div class="space-y-12">
      <div v-for="(job, index) in experience" :key="index" class="relative pl-8 border-l border-slate-700/50">
        <div class="absolute w-3 h-3 bg-emerald-500 rounded-full -left-[6.5px] top-2 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
        <div class="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
          <h4 class="text-xl font-semibold text-slate-200">{{ job.role }} <span class="text-emerald-400">@ {{ job.company }}</span></h4>
          <span class="text-sm text-slate-500 font-medium">{{ job.period }} | {{ job.location }}</span>
        </div>
        <ul class="space-y-3 list-disc list-inside text-slate-400">
          <li v-for="(point, pIndex) in job.achievements" :key="pIndex" class="leading-relaxed">{{ point }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
