<script setup lang="ts">
/**
 * Home — clickminion-inspired conversion flow:
 * aurora hero (inline image pill + serif italic accent) → fanned browser mockups →
 * logo marquee → services → stacked case cards → results counters →
 * ROI calculator → reviews → audit CTA.
 */
useSeoMeta({ title: "Growth Marketing Agency — SEO, Paid Media & Social", ogTitle: "Pulsewave — We turn attention into revenue" });
const t = ref(0);
let timer: ReturnType<typeof setInterval>;
onMounted(() => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => (t.value = (t.value + 1) % testimonials.length), 6000); });
onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <section class="hero">
    <div class="aurora" aria-hidden="true"><i /><i /><i /></div>
    <div class="wrap hero-in">
      <p v-reveal class="badge"><span class="star">★ Top-rated</span> Growth partner for ambitious brands</p>
      <h1 v-split class="hero-title">We turn clicks into <em>customers.</em></h1>
      <p v-reveal class="hero-sub">SEO, paid media, social and conversion design — run by senior specialists and measured in revenue, not vanity metrics.</p>
      <div v-reveal class="hero-cta"><NuxtLink v-magnetic to="/audit" class="btn btn-mint btn-lg">Get a free growth audit <Icon name="arrow" :size="18" /></NuxtLink><NuxtLink to="/cases" class="btn btn-ghost btn-lg">See results</NuxtLink></div>
      <ul v-reveal:stagger class="proof"><li><b>4.9/5</b> from 140+ reviews</li><li>Clients in <b>UK, UAE, US & BD</b></li><li><b>$48M+</b> revenue generated</li></ul>
    </div>
    <div class="mockups" aria-hidden="true">
      <div v-for="(c, i) in cases.slice(0, 3)" :key="c.slug" class="mock" :class="`m${i}`"><div class="bar"><i /><i /><i /></div><div class="mock-body" :style="{ background: c.tint }"><Photo :img="casePhotos[c.slug]" :w="420" :ratio="0.55" sizes="420px" priority /><b>{{ c.client }}</b><span>{{ c.metrics[0][0] }} {{ c.metrics[0][1] }}</span></div></div>
    </div>
  </section>

  <section class="logos" aria-label="Trusted by"><p class="center dim">Trusted by <em class="mint">fast-growing</em> brands in four countries</p>
    <div class="mq"><div class="mq-track"><span v-for="(l, i) in [...logos, ...logos]" :key="i">{{ l }}</span></div></div></section>

  <section class="sec wrap">
    <div class="sec-head"><p class="kicker">Services</p><h2 v-split class="h2">Everything you need to <em>grow</em> under one roof</h2></div>
    <div v-reveal:stagger class="svc-grid">
      <NuxtLink v-for="s in services" :key="s.slug" :to="`/services/${s.slug}`" class="svc">
        <span class="ico" :style="{ background: s.color }"><Icon :name="s.icon" /></span><h3>{{ s.name }}</h3><p>{{ s.short }}</p><span class="kpi">{{ s.kpi }}</span><span class="go"><Icon name="arrow" /></span>
      </NuxtLink>
    </div>
  </section>

  <section class="sec wrap">
    <div class="sec-head"><p class="kicker">Case studies</p><h2 v-split class="h2">Real numbers from <em>real</em> clients</h2></div>
    <CaseStack />
  </section>

  <section class="results"><div class="wrap res-grid">
    <div><b v-count>48M+</b><span>Client revenue driven</span></div><div><b v-count>4.6×</b><span>Average ROAS</span></div><div><b v-count>186%</b><span>Avg. organic growth</span></div><div><b v-count>94%</b><span>Client retention</span></div>
  </div></section>

  <section class="sec wrap">
    <div class="sec-head"><p class="kicker">ROI calculator</p><h2 v-split class="h2">What could better marketing be <em>worth</em>?</h2></div>
    <RoiCalculator />
  </section>

  <section id="reviews" class="sec reviews"><div class="wrap center">
    <p class="kicker">Reviews</p>
    <Transition name="fade" mode="out-in"><blockquote :key="t"><p>“{{ testimonials[t].quote }}”</p><footer><b>{{ testimonials[t].name }}</b> · {{ testimonials[t].role }}</footer></blockquote></Transition>
    <div class="dots" role="tablist"><button v-for="(x, i) in testimonials" :key="i" role="tab" :aria-selected="i === t" :aria-label="`Review ${i + 1}`" :class="{ on: i === t }" @click="t = i" /></div>
  </div></section>

  <section class="wrap cta-box"><div class="aurora sm" aria-hidden="true"><i /><i /></div>
    <h2 v-split class="h2">Ready for growth you can <em>measure?</em></h2><p class="dim">Get a free 20-point audit of your SEO, ads and conversion funnel — delivered in 48 hours.</p>
    <NuxtLink v-magnetic to="/audit" class="btn btn-mint btn-lg">Claim my free audit</NuxtLink></section>
</template>
