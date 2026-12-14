<script setup lang="ts">
const route = useRoute();
const c = computed(() => cases.find((x) => x.slug === route.params.slug));
if (!c.value) throw createError({ statusCode: 404, statusMessage: "Case study not found", fatal: true });
useSeoMeta({ title: () => `${c.value!.client} — ${c.value!.headline}`, description: () => c.value!.story });
</script>
<template>
  <section class="page-hero wrap"><NuxtLink to="/cases" class="dim">← All results</NuxtLink><p class="pill-tag">{{ c!.sector }}</p><h1 v-split class="h1">{{ c!.headline }}</h1><p class="lead dim">{{ c!.client }}</p></section>
  <div class="wrap"><div class="detail-photo"><Photo :img="casePhotos[c!.slug]" :w="1400" :ratio="0.45" sizes="(max-width: 1200px) 100vw, 1150px" priority /></div></div>
  <section class="results"><div class="wrap res-grid three"><div v-for="[v, l] in c!.metrics" :key="l"><b v-count>{{ v }}</b><span>{{ l }}</span></div></div></section>
  <section class="sec wrap narrow"><h2 class="h3">The story</h2><p v-reveal class="lead">{{ c!.story }}</p>
    <h2 class="h3">Services used</h2><div class="chips"><NuxtLink v-for="s in services.filter((x) => c!.services.includes(x.slug))" :key="s.slug" :to="`/services/${s.slug}`" class="on">{{ s.name }}</NuxtLink></div>
    <div class="cta-inline"><p>Want results like {{ c!.client }}?</p><NuxtLink to="/contact" class="btn btn-mint">Talk to a strategist</NuxtLink></div></section>
</template>
