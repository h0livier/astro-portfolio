<script setup lang="ts">
import type { ListOption } from '@/types';

defineProps<{
    languages: ListOption[];
}>();
</script>
<template>
    <div v-for="language in languages" :key="language.name" class="flex justify-between items-center text-sm gap-2">
        <span>{{ language.name }}</span>
        <span class="badge badge-primary badge-soft badge-sm">{{ language.value }}</span>
    </div>
</template>