<script setup lang="ts">
useSeoMeta({ title: "Case Studies & Results", description: "Marketing case studies with real revenue, ROAS and growth numbers." });
const filter = ref("all");
const list = computed(() => (filter.value === "all" ? cases : cases.filter((c) => c.services.includes(filter.value))));
</script>
<template>
  <section class="page-hero wrap"><p class="kicker">Results</p><h1 v-split class="h1">Proof, not <em>promises.</em></h1></section>
  <section class="wrap">
    <div class="chips" role="group" aria-label="Filter by service"><button :class="{ on: filter === 'all' }" @click="filter = 'all'">All</button><button v-for="s in services" :key="s.slug" :class="{ on: filter === s.slug }" @click="filter = s.slug">{{ s.name }}</button></div>
    <TransitionGroup name="list" tag="div" class="case-grid">
      <NuxtLink v-for="c in list" :key="c.slug" :to="`/cases/${c.slug}`" class="case-tile" :style="{ background: c.tint }"><div class="tile-photo"><Photo :img="casePhotos[c.slug]" :w="700" :ratio="0.5" sizes="(max-width: 760px) 100vw, 50vw" /></div><p class="pill-tag">{{ c.sector }}</p><h3>{{ c.client }}</h3><p>{{ c.headline }}</p><b>{{ c.metrics[0][0] }} <small>{{ c.metrics[0][1] }}</small></b></NuxtLink>
    </TransitionGroup>
    <p v-if="!list.length" class="center dim">No case studies for this service yet.</p>
  </section>
</template>
