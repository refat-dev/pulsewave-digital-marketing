<script setup lang="ts">
const route = useRoute();
const s = computed(() => services.find((x) => x.slug === route.params.slug));
if (!s.value) throw createError({ statusCode: 404, statusMessage: "Service not found", fatal: true });
useSeoMeta({ title: () => s.value!.name, description: () => s.value!.short });
const related = computed(() => cases.filter((c) => c.services.includes(s.value!.slug)));
</script>
<template>
  <section class="page-hero wrap"><NuxtLink to="/services" class="dim">← All services</NuxtLink><h1 v-split class="h1">{{ s!.name }}</h1><p class="lead dim">{{ s!.short }}</p><p class="kpi big">{{ s!.kpi }}</p></section>
  <div class="wrap"><div class="detail-photo"><Photo :img="servicePhotos[s!.slug]" :w="1400" :ratio="0.4" sizes="(max-width: 1200px) 100vw, 1150px" priority /></div></div>
  <section class="wrap two-col">
    <div><h2 class="h3">What's included</h2><ul v-reveal:stagger class="checks"><li v-for="p in s!.points" :key="p"><Icon name="check" />{{ p }}</li></ul></div>
    <aside class="side-card"><h2 class="h3">Start with a free audit</h2><p class="dim">We'll review your current {{ s!.name.toLowerCase() }} setup and send 20 prioritised fixes.</p><NuxtLink :to="`/audit`" class="btn btn-mint">Get my audit</NuxtLink><NuxtLink :to="`/contact?service=${s!.slug}`" class="btn btn-ghost">Request a proposal</NuxtLink></aside>
  </section>
  <section v-if="related.length" class="sec wrap"><h2 class="h2">Related <em>results</em></h2><div class="case-grid"><NuxtLink v-for="c in related" :key="c.slug" :to="`/cases/${c.slug}`" class="case-tile" :style="{ background: c.tint }"><p class="pill-tag">{{ c.sector }}</p><h3>{{ c.client }}</h3><p>{{ c.headline }}</p><b>{{ c.metrics[0][0] }} <small>{{ c.metrics[0][1] }}</small></b></NuxtLink></div></section>
</template>
