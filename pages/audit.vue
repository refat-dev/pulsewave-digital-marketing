<script setup lang="ts">
/** Free audit request: URL + email + goal. Shows a "scanning" animation while the request runs. */
useSeoMeta({ title: "Free Growth Audit", description: "Get a free 20-point SEO, ads and conversion audit in 48 hours." });
const { state, msg, submit } = useForm("/api/audit");
</script>
<template>
  <section class="page-hero wrap center"><p class="kicker">Free audit</p><h1 v-split class="h1">Find your biggest <em>growth leaks.</em></h1><p class="lead dim">20 checks across SEO, paid media and conversion — prioritised by revenue impact.</p></section>
  <section class="wrap narrow">
    <form class="audit" novalidate @submit.prevent="submit">
      <label>Website *<input name="url" required placeholder="yourbrand.com" inputmode="url"></label>
      <label>Email *<input name="email" type="email" required placeholder="you@yourbrand.com"></label>
      <label>Main goal<select name="goal"><option>More leads</option><option>More online sales</option><option>Lower ad costs</option><option>Rank higher on Google</option></select></label>
      <button class="btn btn-mint btn-lg" :disabled="state === 'loading'">{{ state === 'loading' ? 'Scanning…' : 'Run my free audit' }}</button>
      <div v-if="state === 'loading'" class="scan" aria-hidden="true"><span /></div>
      <p class="form-msg" :class="state" role="status">{{ msg }}</p>
    </form>
    <ul v-reveal:stagger class="checks cols"><li v-for="c in ['Core Web Vitals', 'Indexation & crawl', 'Keyword gaps', 'Ad account structure', 'Tracking accuracy', 'Landing page UX']" :key="c"><Icon name="check" />{{ c }}</li></ul>
  </section>
</template>
