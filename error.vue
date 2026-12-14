<script setup lang="ts">
/** Nuxt error page (404 and unexpected errors). */
const props = defineProps<{ error: { statusCode: number; statusMessage?: string } }>();
useSeoMeta({ title: props.error.statusCode === 404 ? "Page not found" : "Error" });
</script>
<template>
  <AppHeader />
  <main class="page-hero wrap center err-page"><p class="kicker">{{ error.statusCode }}</p><h1 class="h1">{{ error.statusCode === 404 ? "This page took a wrong turn." : "Something went wrong." }}</h1><p class="lead dim">{{ error.statusMessage }}</p><button class="btn btn-mint" @click="clearError({ redirect: '/' })">Back to home</button></main>
  <AppFooter />
</template>
