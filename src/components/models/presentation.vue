<script setup lang="ts">
import picture from '@/assets/picture.jpg'
import { ui } from '@/i18n/ui'
import { useTranslations } from '@/i18n/utils'
import { useProfileData } from '@/services/useProfileData'

const props = withDefaults(defineProps<{
    lang?: keyof typeof ui
}>(), {
    lang: 'fr'
})

const t = useTranslations(props.lang)
const { fullName, contactHeader } = useProfileData(props.lang)

const contactHref = (value: string) => {
    if (/^https?:\/\//i.test(value)) return value
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return `mailto:${value}`
    if (/^\+[\d\s]+$/.test(value)) return `tel:${value.replace(/\s/g, '')}`
    return undefined
}

const print = () => {
    window.print()
}
</script>
<template>
    <div class="card bg-base-100 shadow overflow-hidden">
        <!-- Banner -->
        <div class="h-40 bg-linear-to-br from-secondary/50 via-primary/30 to-accent/40"></div>
        <div class="px-5 pb-5">
            <!-- Avatar overlapping the banner -->
            <div class="-mt-26 mb-3 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <img
                    :src="picture.src"
                    alt="Développeur web full stack Olivier Hayot spécialisé Next.js .NET"
                    class="w-50 h-50 rounded-full border-4 border-base-100 object-cover shadow-lg"
                />
            </div>
            <div class="my-4">
                <h1 class="text-2xl md:text-3xl font-extrabold leading-none">
                    {{ fullName }}
                    <br />
                    <span class="text-lg md:text-xl mt-2 text-primary font-semibold">{{ t('cvHeader.title') }}</span>
                </h1>
            </div>
            <p class="text-base-content/70 mt-0.5">{{ t('intro') }}</p>
            <div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-base-content/60">
                <template v-for="contact in contactHeader" :key="contact.name">
                    <a
                        v-if="contactHref(contact.value)"
                        :href="contactHref(contact.value)"
                        :target="contact.value.startsWith('http') ? '_blank' : undefined"
                        rel="noopener noreferrer"
                        class="hover:text-primary transition-colors"
                    >{{ contact.value }}</a>
                    <span v-else>{{ contact.value }}</span>
                </template>
            </div>
            <div class="mt-3 flex gap-3 items-center">
                <button class="btn btn-primary btn-sm bg-primary border-0 shadow-blue-300 text-white" @click="print" type="button">{{t("printButton")}}</button>
            
                <a href="https://github.com/h0livier" target="_blank" rel="noopener noreferrer">
                    <i class="devicon-github-plain text-2xl hover:text-primary transition-colors"></i>
                </a>
                <a href="https://www.linkedin.com/in/olivier-hayot/" target="_blank" rel="noopener noreferrer">
                    <i class="devicon-linkedin-plain text-2xl hover:text-primary transition-colors"></i>
                </a>
            </div>
        </div>
    </div>
</template>