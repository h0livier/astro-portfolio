<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <section class="mt-2.5 first:mt-0">
    <p class="border-b border-black pb-0.5 font-bold uppercase tracking-wide text-md">
      {{ title }}
    </p>
    <div class="mt-1">
      <slot />
    </div>
  </section>
</template>
