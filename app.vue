<script setup>
import { portfolioData } from '~/data/portfolio'
</script>

<template>
  <div class="min-h-screen bg-slate-900 text-slate-300 font-sans selection:bg-emerald-500/30 leading-relaxed">
    
    <!-- Hero Section -->
    <AppHeader :personal="portfolioData.personal" :summary="portfolioData.summary" />

    <main class="max-w-5xl mx-auto px-6 space-y-24 pb-24">
      
      <!-- Experience -->
      <ExperienceSection :experience="portfolioData.experience" />

      <!-- Projects -->
      <ProjectsSection :projects="portfolioData.projects" />

      <!-- Skills -->
      <SkillsSection :skills="portfolioData.skills" />

      <!-- Certifications & Education -->
      <EducationSection :certifications="portfolioData.certifications" :education="portfolioData.education" />

    </main>

    <AppFooter :personal="portfolioData.personal" />
  </div>
</template>