<script setup lang="ts">
import type { ListOption } from '@/types';

defineProps<{
    skills: ListOption[];
}>();
</script>
<template>
    <div v-for="skill in skills" :key="skill.name" class="mb-2">
        <p class="text-sm sm:text-sm font-semibold">{{ skill.name }}</p>
        <p class="text-sm text-base-content/60">{{ skill.value }}</p>
    </div>
</template>