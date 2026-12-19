<script setup lang="ts">
import type { ui } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils'
import type { Certification } from '@/types'

const props = defineProps<{
    lang: keyof typeof ui;
    certifications: Certification[];
}>();
const t = useTranslations(props.lang)
</script>
<template>
    <div class="space-y-3">
        <a
            v-for="cert in certifications"
            :key="cert.name"
            :href="cert.link || undefined"
            target="_blank"
            rel="noopener noreferrer"
            class="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 cursor-pointer hover:opacity-80 transition-opacity"
        >
            <div class="flex flex-col md:flex-row  md:justify-start items-start md:items-center gap-3">
                <img v-if="cert.logo" :src="cert.logo" :alt="cert.name" :title="cert.name" class="w-16 h-16 sm:w-20 sm:h-20 shrink-0 object-contain" />
                <div class="flex-1">
                    <p class="text-sm font-semibold">{{ cert.name }} - <span class="text-base-content/60">{{ cert.issuer }}</span></p>
                    <p class="text-sm text-base-content/60">{{ cert.date }} - {{ t('validUntil') }} {{ cert.validUntil }}</p>
                </div>
            </div>
        </a>
    </div>
</template>