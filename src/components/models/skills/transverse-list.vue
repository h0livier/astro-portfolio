<script setup lang="ts">
import type { Place } from '@/types';

defineProps<{
    skills: Place[];
}>();
</script>
<template>
    <div v-for="(skill, index) in skills" :key="skill.name" class="mb-2">
        <p class="text-sm sm:text-sm font-semibold">
            <span class="text-primary italic text-sm mr-1">0{{ index + 1 }}</span>
            {{ skill.name }}
        </p>
        <p class="text-sm text-base-content/60 leading-relaxed">{{ skill.description }}</p>
    </div>
</template>