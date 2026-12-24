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
    <div class="grid gap-4 sm:grid-cols-2">
        <component
            :is="cert.link ? 'a' : 'div'"
            v-for="cert in certifications"
            :key="cert.name"
            :href="cert.link || undefined"
            :target="cert.link ? '_blank' : undefined"
            :rel="cert.link ? 'noopener noreferrer' : undefined"
            class="group card card-side bg-base-100 border border-base-300/60 shadow-sm overflow-hidden
                   transition-all duration-300 ease-out
                   hover:-translate-y-1 hover:shadow-xl hover:border-primary/40"
            :class="{ 'cursor-pointer': cert.link }"
        >

            <div class="card-body flex-row items-center gap-4 p-4 sm:p-5">
                <!-- Logo -->
                <figure
                    v-if="cert.logo"
                    class="shrink-0 rounded-xl bg-base-200/60 p-2 ring-1 ring-base-300/50
                           transition-all duration-300 group-hover:bg-base-200 group-hover:ring-primary/30"
                >
                    <img
                        :src="cert.logo"
                        :alt="cert.name"
                        :title="cert.name"
                        class="h-14 w-14 sm:h-16 sm:w-16 object-contain
                               transition-transform duration-300 group-hover:scale-105"
                    />
                </figure>

                <!-- Contenu -->
                <div class="min-w-0 flex-1 space-y-2">
                    <div>
                        <h3 class="card-title text-base font-semibold leading-snug
                                   transition-colors duration-300 group-hover:text-primary">
                            {{ cert.name }}
                        </h3>
                        <p class="text-sm font-medium tracking-wide text-base-content/60">
                            {{ cert.issuer }}
                        </p>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <span class="badge badge-ghost badge-sm gap-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {{ cert.date }}
                        </span>
                        <span class="badge badge-outline badge-primary badge-sm">
                            {{ t('validUntil') }} {{ cert.validUntil }}
                        </span>
                    </div>
                </div>

                <!-- Icône de lien externe -->
                <svg
                    v-if="cert.link"
                    xmlns="http://www.w3.org/2000/svg"
                    class="hidden sm:block h-5 w-5 shrink-0 text-base-content/30
                           transition-all duration-300 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"
                >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
            </div>
        </component>
    </div>
</template>