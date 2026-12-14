<script setup lang="ts">
const { state, msg, submit } = useForm("/api/newsletter");
</script>
<template>
  <footer class="ftr">
    <div class="wrap ftr-grid">
      <div><NuxtLink to="/" class="logo">Pulsewave</NuxtLink><p class="dim">Performance marketing for brands that want growth they can measure. London · Dubai · Dhaka.</p>
        <form class="nl" novalidate @submit.prevent="submit"><label for="nl" class="sr">Email</label><input id="nl" name="email" type="email" required placeholder="Weekly growth insights"><button class="btn btn-mint" :disabled="state === 'loading'">Join</button></form>
        <p class="form-msg" :class="state" role="status">{{ msg }}</p></div>
      <div><h3>Services</h3><NuxtLink v-for="s in services" :key="s.slug" :to="`/services/${s.slug}`">{{ s.name }}</NuxtLink></div>
      <div><h3>Company</h3><NuxtLink to="/about">About</NuxtLink><NuxtLink to="/cases">Case studies</NuxtLink><NuxtLink to="/audit">Free audit</NuxtLink><NuxtLink to="/contact">Contact</NuxtLink></div>
      <div><h3>Contact</h3><a href="mailto:grow@pulsewave.agency">grow@pulsewave.agency</a><a href="tel:+442000000000">+44 20 0000 0000</a><p class="dim">Mon–Fri 9:00–18:00</p></div>
    </div>
    <p class="wrap copy dim">© {{ new Date().getFullYear() }} Pulsewave Ltd. All rights reserved.</p>
  </footer>
</template>
