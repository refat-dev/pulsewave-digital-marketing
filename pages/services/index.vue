<script setup lang="ts">useSeoMeta({ title: "Services", description: "SEO, performance marketing, social media, branding and CRO services." });</script>
<template>
  <section class="page-hero wrap"><p class="kicker">Services</p><h1 v-split class="h1">Five disciplines. <em>One</em> growth plan.</h1><p class="lead dim">Each service works on its own — together they compound.</p></section>
  <section class="wrap svc-rows">
    <NuxtLink v-for="(s, i) in services" :key="s.slug" v-reveal :to="`/services/${s.slug}`" class="svc-row"><span class="n">0{{ i + 1 }}</span><h2>{{ s.name }}</h2><p class="dim">{{ s.short }}</p><span class="kpi">{{ s.kpi }}</span><Icon name="arrow" /></NuxtLink>
  </section>
</template>
