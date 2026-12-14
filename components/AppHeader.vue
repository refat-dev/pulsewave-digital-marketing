<script setup lang="ts">
/** Top header + floating dock nav (clickminion pattern P6) that appears after the hero. */
const route = useRoute();
const open = ref(false);
const dock = ref(false);
const links = [["/services", "Services"], ["/cases", "Results"], ["/about", "About"], ["/contact", "Contact"]];
onMounted(() => { const on = () => (dock.value = scrollY > innerHeight * 0.8); on(); addEventListener("scroll", on, { passive: true }); });
watch(() => route.fullPath, () => (open.value = false));
</script>
<template>
  <header class="hdr" :class="{ light: route.path !== '/' }">
    <NuxtLink to="/" class="logo" aria-label="Pulsewave home"><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#5CF2C6"/><path d="M4 17h6l3-8 5 16 3-8h7" fill="none" stroke="#070B1F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Pulsewave</NuxtLink>
    <nav class="hdr-links" aria-label="Main"><NuxtLink v-for="[to, l] in links" :key="to" :to="to">{{ l }}</NuxtLink></nav>
    <NuxtLink v-magnetic to="/audit" class="btn btn-mint hide-sm">Free audit <Icon name="arrow" :size="16" /></NuxtLink>
    <button class="burger" :aria-expanded="open" aria-controls="mnav" aria-label="Menu" @click="open = !open"><span /><span /></button>
  </header>
  <Transition name="fade"><nav v-if="open" id="mnav" class="mnav" aria-label="Mobile"><NuxtLink to="/">Home</NuxtLink><NuxtLink v-for="[to, l] in links" :key="to" :to="to">{{ l }}</NuxtLink><NuxtLink to="/audit" class="btn btn-mint">Get a free audit</NuxtLink></nav></Transition>
  <Transition name="dock"><nav v-if="dock" class="dock" aria-label="Quick navigation">
    <NuxtLink to="/cases">Work</NuxtLink><NuxtLink to="/services">Services</NuxtLink>
    <NuxtLink to="/contact" class="dock-cta"><span class="pulse" aria-hidden="true" />Let's talk</NuxtLink><NuxtLink to="/#reviews">Reviews</NuxtLink>
  </nav></Transition>
</template>
