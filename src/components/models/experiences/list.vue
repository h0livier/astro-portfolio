<script setup lang="ts">
import type { ui } from '@/i18n/ui';
import { useTranslations } from '@/i18n/utils'
import { pluralize } from '@/helpers/string';
import type { WorkPlace } from '@/types';

const props = defineProps<{
    lang: keyof typeof ui;
    experiences: WorkPlace[];
}>();
const t = useTranslations(props.lang);
</script>
<template>
    <div v-for="experience in experiences" :key="experience.name" class="mb-4">
        <time class="text-xs sm:text-sm font-mono italic text-base-content/70">{{ experience.date }}</time>
        <div class="mt-2 mb-2">
            <div class="text-base sm:text-lg md:text-xl font-black">{{ experience.name }}</div>
            <h3 class="text-xs sm:text-sm italic mb-1 text-base-content/80">{{ experience.title }}</h3>
        </div>
        <p class="text-sm text-base-content/80 leading-relaxed">{{ experience.description }}</p>
        <div class="mt-2 flex flex-wrap gap-1">
            <span v-for="(skill, index) in experience.skills" :key="index" class="badge badge-info badge-soft badge-sm">{{ skill }}</span>
        </div>
        <div v-if="experience.missions && experience.missions.length > 0" class="mt-3">
            <h4 class="text-sm sm:text-base font-semibold mb-2">{{ pluralize(t("mission"), experience.missions.length) }} :</h4>
            <div v-for="(mission, index) in experience.missions" :key="mission.date" class="ml-2 sm:ml-3">
                <details class="collapse collapse-plus" :name="mission.title" :open="index === 0">
                    <summary class="collapse-title px-2 sm:px-4">
                        <span class="font-semibold">{{ mission.enterprise}}</span> | <span class="text-xs sm:text-sm font-mono italic text-base-content/70">{{ mission.date }}</span>
                        <br />
                        <p class="text-sm italic mt-1 text-base-content/80">{{ mission.title }}</p>
                    </summary>
                    <div class="collapse-content">
                        <p class="text-sm text-base-content/80 leading-relaxed">{{ mission.description }}</p>
                        <div class="mt-2 flex flex-wrap gap-1">
                            <span v-for="(skill, index) in mission.skills" :key="index" class="badge badge-info badge-soft badge-sm">{{ skill }}</span>
                        </div>
                    </div>
                </details>
            </div>
        </div>
    </div>
</template>