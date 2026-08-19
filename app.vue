<script setup>
import { portfolioData } from '~/data/portfolio'
</script>

<template>
  <div class="min-h-screen bg-slate-900 text-slate-300 font-sans selection:bg-emerald-500/30 leading-relaxed">
    
    <!-- Hero Section -->
    <header class="max-w-5xl mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center gap-12">
      <div class="flex-1 space-y-6 text-center md:text-left">
        <h1 class="text-4xl md:text-5xl font-bold text-slate-100 tracking-tight">
          {{ portfolioData.personal.name }}
        </h1>
        <h2 class="text-xl md:text-2xl text-emerald-400 font-medium">
          {{ portfolioData.personal.title }}
        </h2>
        <p class="text-lg text-slate-400">
          {{ portfolioData.summary }}
        </p>
        <div class="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
          <a :href="'mailto:' + portfolioData.personal.email" class="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-4 py-2 rounded-lg hover:bg-emerald-500/20 transition">Email Me</a>
          <a :href="'https://' + portfolioData.personal.github" target="_blank" class="text-slate-400 hover:text-slate-100 transition">GitHub</a>
          <a :href="'https://' + portfolioData.personal.linkedin" target="_blank" class="text-slate-400 hover:text-slate-100 transition">LinkedIn</a>
        </div>
      </div>
      <div class="w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl">
        <img :src="portfolioData.personal.photo" alt="Profile" class="w-full h-full object-cover" />
      </div>
    </header>

    <main class="max-w-5xl mx-auto px-6 space-y-24 pb-24">
      
      <!-- Experience -->
      <section>
        <h3 class="text-2xl font-bold text-slate-100 mb-8 border-b border-slate-800 pb-2">Experience</h3>
        <div class="space-y-12">
          <div v-for="(job, index) in portfolioData.experience" :key="index" class="relative pl-8 border-l border-slate-700/50">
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

      <!-- Projects -->
      <section>
        <h3 class="text-2xl font-bold text-slate-100 mb-8 border-b border-slate-800 pb-2">Featured Projects</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="(project, index) in portfolioData.projects" :key="index" class="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 hover:border-emerald-500/30 hover:bg-slate-800/50 transition duration-300">
            <h4 class="text-lg font-semibold text-slate-200 mb-3">{{ project.title }}</h4>
            <p class="text-sm text-slate-400 mb-6">{{ project.description }}</p>
            <div class="flex flex-wrap gap-2 mt-auto">
              <span v-for="tech in project.tech" :key="tech" class="text-xs bg-slate-900 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded">{{ tech }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Skills -->
      <section>
        <h3 class="text-2xl font-bold text-slate-100 mb-8 border-b border-slate-800 pb-2">Technical Arsenal</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div v-for="(skillGroup, index) in portfolioData.skills" :key="index">
            <h4 class="text-md font-medium text-slate-300 mb-4">{{ skillGroup.category }}</h4>
            <div class="flex flex-wrap gap-2">
              <span v-for="item in skillGroup.items" :key="item" class="text-sm bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700">{{ item }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Certifications & Education -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 class="text-2xl font-bold text-slate-100 mb-8 border-b border-slate-800 pb-2">Certifications</h3>
          <ul class="space-y-4 text-slate-400">
            <li v-for="(cert, index) in portfolioData.certifications" :key="index" class="flex items-start gap-3">
              <span class="text-emerald-400 mt-1">▹</span>
              <span class="text-sm">{{ cert }}</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="text-2xl font-bold text-slate-100 mb-8 border-b border-slate-800 pb-2">Education</h3>
          <div v-for="(edu, index) in portfolioData.education" :key="index" class="mb-4">
            <h4 class="text-lg font-medium text-slate-200">{{ edu.degree }}</h4>
            <p class="text-sm text-slate-400">{{ edu.institution }} • {{ edu.year }}</p>
          </div>
        </div>
      </section>

    </main>

    <footer class="border-t border-slate-800 text-center py-8 text-sm text-slate-500">
      <p>Built with Nuxt & Tailwind by {{ portfolioData.personal.name }}</p>
    </footer>
  </div>
</template>