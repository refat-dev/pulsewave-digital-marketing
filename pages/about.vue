<script setup lang="ts">useSeoMeta({ title: "About", description: "Meet Pulsewave — senior marketers obsessed with measurable growth." });
const team = [["Sana Malik", "Founder & CEO"], ["Oliver Grant", "Head of Paid Media"], ["Rhea Kapoor", "SEO Director"], ["Tariq Hasan", "Creative Lead"]];</script>
<template>
  <section class="page-hero wrap"><p class="kicker">About</p><h1 v-split class="h1">Senior people. <em>Honest</em> numbers.</h1><p class="lead dim">Founded in 2018, Pulsewave is a 35-person team of specialists who used to run marketing in-house — so we report like owners, not vendors.</p></section>
  <section class="wrap value-grid" v-reveal:stagger>
    <div class="side-card"><h3>Profit over vanity</h3><p class="dim">Every report starts with revenue and margin, not impressions.</p></div>
    <div class="side-card"><h3>No lock-in</h3><p class="dim">Monthly rolling contracts. You own every account and asset.</p></div>
    <div class="side-card"><h3>Test everything</h3><p class="dim">60+ experiments a month across our client base — we share what wins.</p></div>
  </section>
  <section class="sec wrap"><h2 class="h2">Leadership</h2><div v-reveal:stagger class="team"><div v-for="[n, r] in team" :key="n" class="member"><span>{{ n.split(' ').map((x) => x[0]).join('') }}</span><b>{{ n }}</b><small class="dim">{{ r }}</small></div></div></section>
</template>
