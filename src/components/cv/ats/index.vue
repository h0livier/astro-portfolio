<script setup lang="ts">
import { pluralize } from '@/helpers/string'
import type { ui } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils'
import { useProfileData } from '@/services/useProfileData';
import cvAtsSection from './section.vue'

interface CVProps {
  showMissions?: boolean
  showResponsibilities?: boolean
  showCertifications?: boolean
  showAbout?: boolean
  lang: keyof typeof ui;
}

const props = withDefaults(defineProps<CVProps>(), {
  showMissions: true,
  showResponsibilities: false,
  showCertifications: true,
  showAbout: true
})
const {fullName, educations, experiences, certifications, contacts, languages, skills, transverseSkills } = useProfileData(props.lang)
const t = useTranslations(props.lang)
</script>

<template>
  <div class="hidden print:block bg-white px-4 py-3 text-[12px] leading-snug text-black">
    <header>
      <h1 class="text-2xl font-bold">{{ fullName }}</h1>
      <h2 class="mt-0.5 text-base font-semibold">{{ t('cvHeader.title') }}</h2>
      <p class="mt-1 break-words">
        <span v-for="(contact, index) in contacts" :key="`${contact.name}-${contact.value}`">
          <span v-if="index > 0"> | </span>
          {{ contact.value }}
        </span>
      </p>
      <p class="mt-1">
        <span v-for="(language, index) in languages" :key="`${language.name}-${language.value}`">
          <span v-if="index > 0"> | </span>
          {{ language.name }}: {{ language.value }}
        </span>
      </p>
    </header>

    <cvAtsSection v-if="props.showAbout !== false" :title="t('aboutMe')">
      <p>{{ t('cvHeader.description') }}</p>
    </cvAtsSection>

    <cvAtsSection :title="t('workExperience')">
      <article v-for="experience in experiences" :key="`${experience.name}-${experience.date}-${experience.title}`" class="mt-2.5 first:mt-0 break-inside-avoid">
        <div class="flex items-baseline justify-between gap-3">
          <h4 class="font-bold">{{ experience.title }}</h4>
          <p class="text-right italic">{{ experience.date }}</p>
        </div>
        <p class="font-semibold">{{ experience.name }}</p>
        <p class="mt-1">{{ experience.description }}</p>
        <p v-if="experience.skills?.length" class="mt-1">
          <span class="font-semibold">{{ t('skills') }}:</span>
          {{ experience.skills.join(', ') }}
        </p>
        <div v-if="props.showResponsibilities !== false && experience.responsibilities?.length" class="mt-1">
          <p class="font-semibold">{{ t('responsibilities') }}:</p>
          <ul class="ml-4 list-disc">
            <li v-for="responsibility in experience.responsibilities" :key="responsibility">{{ responsibility }}</li>
          </ul>
        </div>

        <div v-if="props.showMissions !== false && experience.missions?.length" class="mt-1.5">
          <p class="font-semibold">{{ pluralize(t('mission'), experience.missions.length) }}:</p>
          <div v-for="mission in experience.missions" :key="`${experience.name}-${mission.date}`" class="mt-1 pl-3">
            <div class="flex items-baseline justify-between gap-3">
              <p class="font-semibold">{{ mission.enterprise }} | {{ mission.title }}</p>
              <p class="text-right italic">{{ mission.date }}</p>
            </div>
            <p>{{ mission.description }}</p>
            <p v-if="mission.skills?.length" class="mt-0.5">
              <span class="font-semibold">{{ t('skills') }}:</span>
              {{ mission.skills.join(', ') }}
            </p>
            <div v-if="props.showResponsibilities !== false && mission.responsibilities?.length" class="mt-0.5">
              <p class="font-semibold">{{ t('responsibilities') }}:</p>
              <ul class="ml-4 list-disc">
                <li v-for="responsibility in mission.responsibilities" :key="responsibility">{{ responsibility }}</li>
              </ul>
            </div>
          </div>
        </div>
      </article>
    </cvAtsSection>

    <cvAtsSection v-if="props.showCertifications !== false" :title="t('certificationsTitle')">
      <article v-for="certification in certifications" :key="`${certification.name}-${certification.date}`" class="mt-1.5 first:mt-0 break-inside-avoid">
        <div class="flex items-baseline justify-between gap-3">
          <h4 class="font-bold">{{ certification.name }}</h4>
          <p class="text-right italic">
            {{ certification.date }} -
            <span v-if="certification.validUntil">
              {{ t('validUntil') }}:
              {{ certification.validUntil }}
            </span>
          </p>
        </div>
        <p>{{ certification.issuer }}</p>
      </article>
    </cvAtsSection>

    <cvAtsSection :title="t('education')">
      <article v-for="education in educations" :key="`${education.name}-${education.date}`" class="mt-1.5 first:mt-0 break-inside-avoid">
        <div class="flex items-baseline justify-between gap-3">
          <h4 class="font-bold">{{ education.name }}</h4>
          <p class="text-right italic">{{ education.date }}</p>
        </div>
        <p>{{ education.description }}</p>
      </article>
    </cvAtsSection>

    <cvAtsSection :title="t('skills')">
      <div v-for="skill in skills" :key="skill.name" class="mt-1 first:mt-0 break-inside-avoid">
        <p>
          <span class="font-semibold">{{ skill.name }}:</span>
          {{ skill.value }}
        </p>
      </div>
    </cvAtsSection>
  </div>
</template>
