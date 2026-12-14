<script setup lang="ts">
/** Interactive ROI estimator: sliders → projected leads & revenue, numbers tween smoothly. */
const spend = ref(10000), cvr = ref(2.5), aov = ref(180);
const cpc = 1.6;
const clicks = computed(() => spend.value / cpc);
const lift = 1.45; // typical uplift after our CRO + targeting
const now = computed(() => clicks.value * (cvr.value / 100) * aov.value);
const after = computed(() => clicks.value * ((cvr.value * lift) / 100) * aov.value);
const shown = ref(after.value);
watch(after, (v) => { const from = shown.value, t0 = performance.now(); const step = (t: number) => { const k = Math.min(1, (t - t0) / 500); shown.value = from + (v - from) * (1 - Math.pow(1 - k, 3)); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
</script>
<template>
  <div class="roi">
    <div class="roi-in">
      <label>Monthly ad spend <b>{{ fmt(spend) }}</b><input v-model.number="spend" type="range" min="2000" max="100000" step="1000"></label>
      <label>Current conversion rate <b>{{ cvr.toFixed(1) }}%</b><input v-model.number="cvr" type="range" min="0.5" max="8" step="0.1"></label>
      <label>Average order value <b>{{ fmt(aov) }}</b><input v-model.number="aov" type="range" min="20" max="2000" step="10"></label>
    </div>
    <div class="roi-out" aria-live="polite">
      <p class="dim">Revenue today</p><p class="now">{{ fmt(now) }}</p>
      <p class="dim">Projected with Pulsewave</p><p class="after">{{ fmt(shown) }}</p>
      <p class="gain">+{{ fmt(after - now) }} / month</p>
      <small class="dim">Estimate based on a 45% conversion lift — our 2026 client median.</small>
    </div>
  </div>
</template>
