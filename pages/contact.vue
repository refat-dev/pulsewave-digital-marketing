<script setup lang="ts">
useSeoMeta({ title: "Contact", description: "Request a proposal from Pulsewave." });
const route = useRoute();
const { state, msg, submit } = useForm("/api/lead");
</script>
<template>
  <section class="page-hero wrap"><p class="kicker">Contact</p><h1 v-split class="h1">Let's grow <em>together.</em></h1></section>
  <section class="wrap two-col">
    <form class="form" novalidate @submit.prevent="submit">
      <div class="row2"><label>Name *<input name="name" required minlength="2" autocomplete="name"></label><label>Work email *<input name="email" type="email" required autocomplete="email"></label></div>
      <div class="row2"><label>Company<input name="company" autocomplete="organization"></label>
        <label>Service<select name="service" :value="route.query.service || ''"><option value="">Not sure yet</option><option v-for="s in services" :key="s.slug" :value="s.slug">{{ s.name }}</option></select></label></div>
      <fieldset><legend>Monthly marketing budget *</legend><div class="chips"><label v-for="(b, i) in ['< $5k/mo', '$5–15k/mo', '$15–50k/mo', '$50k+/mo']" :key="b"><input type="radio" name="budget" :value="b" required :checked="i === 1"><span>{{ b }}</span></label></div></fieldset>
      <label>What are your goals? *<textarea name="message" rows="5" required minlength="10" /></label>
      <input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button v-magnetic class="btn btn-mint btn-lg" :disabled="state === 'loading'">{{ state === 'loading' ? 'Sending…' : 'Request proposal' }}</button>
      <p class="form-msg" :class="state" role="status">{{ msg }}</p>
    </form>
    <aside class="side-card"><h2 class="h3">Prefer to talk?</h2><p><a href="tel:+442000000000">+44 20 0000 0000</a><br><a href="mailto:grow@pulsewave.agency">grow@pulsewave.agency</a></p><p class="dim">London · Dubai · Dhaka<br>Replies within 24 hours.</p></aside>
  </section>
</template>
