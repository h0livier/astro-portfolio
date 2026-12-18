<script setup lang="ts">
import type { Place } from '@/types';

defineProps<{
    educations: Place[];
}>();
</script>
<template>
    <div v-for="education in educations" :key="education.name" class="mb-3">
        <time class="text-xs sm:text-sm font-mono italic text-base-content/70">{{ education.date }}</time>
        <h3 class="text-base sm:text-lg md:text-xl font-black">{{ education.name }}</h3>
        <p class="text-sm text-base-content/80 leading-relaxed">{{ education.description }}</p>
    </div>
</template>

