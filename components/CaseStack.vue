<script setup lang="ts">
/** Stacked sticky case cards (clickminion pattern P5): each card pins, the next slides over it and the previous scales down. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const root = ref<HTMLElement>();
onMounted(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const cards = root.value!.querySelectorAll<HTMLElement>(".cs-card");
  cards.forEach((c, i) => { if (i < cards.length - 1) gsap.to(c, { scale: 0.92, opacity: 0.55, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 120px", scrub: true } }); });
});
</script>
<template>
  <div ref="root" class="cs">
    <article v-for="(c, i) in cases" :key="c.slug" class="cs-card" :style="{ background: c.tint, top: `${100 + i * 16}px` }">
      <div class="cs-copy"><p class="pill-tag">{{ c.sector }}</p><h3>{{ c.client }}</h3><p class="cs-head">{{ c.headline }}</p>
        <div class="cs-metrics"><div v-for="[v, l] in c.metrics" :key="l"><b>{{ v }}</b><span>{{ l }}</span></div></div>
        <NuxtLink :to="`/cases/${c.slug}`" class="btn btn-dark">Read case study <Icon name="arrow" :size="16" /></NuxtLink></div>
      <div class="cs-browser" aria-hidden="true"><div class="bar"><i /><i /><i /><span>{{ c.client.toLowerCase().replace(/\s/g, '') }}.com</span></div>
        <div class="page has-photo"><Photo :img="casePhotos[c.slug]" :w="640" :ratio="0.62" sizes="(max-width: 860px) 0px, 40vw" /><div class="h" /><div class="l w8" /><div class="l w6" /></div></div>
    </article>
  </div>
</template>
