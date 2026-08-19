<script setup>
defineProps({
  skills: Array
})
</script>

<template>
  <section>
    <h3 class="text-2xl font-bold text-slate-100 mb-8 border-b border-slate-800 pb-2">Technical Arsenal</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div v-for="(skillGroup, index) in skills" :key="index">
        <h4 class="text-md font-medium text-slate-300 mb-4">{{ skillGroup.category }}</h4>
        <div class="flex flex-wrap gap-2">
          <span v-for="item in skillGroup.items" :key="item" class="text-sm bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700">{{ item }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
