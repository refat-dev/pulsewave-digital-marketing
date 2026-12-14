<script setup lang="ts">
/** Photo — responsive Unsplash image (see utils/images.ts). Fills its parent with object-fit: cover. */
const props = withDefaults(defineProps<{ img: Photo; w?: number; ratio?: number; sizes?: string; priority?: boolean }>(), {
  w: 800, ratio: 0, sizes: "(max-width: 760px) 100vw, 50vw", priority: false,
});
const h = (x: number) => (props.ratio ? Math.round(x * props.ratio) : undefined);
const src = computed(() => photoUrl(props.img, props.w, h(props.w)));
const srcset = computed(() => [props.w / 2, props.w, props.w * 2].map((x) => `${photoUrl(props.img, Math.round(x), h(x))} ${Math.round(x)}w`).join(", "));
</script>

<template>
  <img class="photo" :src="src" :srcset="srcset" :sizes="sizes" :alt="img.alt" :loading="priority ? 'eager' : 'lazy'" decoding="async" />
</template>
