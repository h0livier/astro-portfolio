<script setup lang="ts">
import { ref, onMounted } from "vue";
import { Theme } from "@/types";

const isLight = ref(false);

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {}
}

function onToggle() {
  applyTheme(isLight.value ? Theme.Light : Theme.Default);
}

onMounted(() => {
  // lit le thème déjà posé sur <html> (par le script anti-flash)
  isLight.value = document.documentElement.getAttribute("data-theme") === Theme.Light;
});
</script>
<template>
  <!-- Switch clair / sombre -->
  <label class="swap swap-rotate btn btn-ghost btn-sm btn-primary btn-square" aria-label="Changer de thème">
    <input type="checkbox" id="theme-toggle" v-model="isLight" @change="onToggle" />

    <!-- lune : visible en thème clair (checkbox cochée) -->
    <svg class="swap-on h-5 w-5 fill-current" viewBox="0 0 24 24">
      <path d="M21.64 13a1 1 0 0 0-1.05-.14 8.05 8.05 0 0 1-3.37.73 8.15 8.15 0 0 1-8.14-8.1 8.59 8.59 0 0 1 .25-2A1 1 0 0 0 8 2.36 10.14 10.14 0 1 0 22 14.05a1 1 0 0 0-.36-1.05zm-9.5 6.69A8.14 8.14 0 0 1 7.08 5.22v.27a10.15 10.15 0 0 0 10.14 10.14 9.79 9.79 0 0 0 2.1-.22 8.11 8.11 0 0 1-7.18 4.28z" />
    </svg>

    <!-- soleil : visible en thème sombre (checkbox décochée) -->
    <svg class="swap-off h-5 w-5 fill-current" viewBox="0 0 24 24">
      <path d="M5.64 17l-.71.71a1 1 0 0 0 1.41 1.41l.71-.71A1 1 0 0 0 5.64 17zM5 12a1 1 0 0 0-1-1H3a1 1 0 0 0 0 2h1a1 1 0 0 0 1-1zm7-7a1 1 0 0 0 1-1V3a1 1 0 0 0-2 0v1a1 1 0 0 0 1 1zM5.64 7.05a1 1 0 0 0 .7.29 1 1 0 0 0 .71-.29 1 1 0 0 0 0-1.41l-.71-.71a1 1 0 0 0-1.41 1.41zm12 .29a1 1 0 0 0 .7-.29l.71-.71a1 1 0 1 0-1.41-1.41l-.71.71a1 1 0 0 0 0 1.41 1 1 0 0 0 .71.29zM21 11h-1a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2zm-9 8a1 1 0 0 0-1 1v1a1 1 0 0 0 2 0v-1a1 1 0 0 0-1-1zm6.36-2A1 1 0 0 0 17 18.36l.71.71a1 1 0 0 0 1.41-1.41l-.71-.71a1 1 0 0 0-.05-.05zM12 6.5A5.5 5.5 0 1 0 17.5 12 5.51 5.51 0 0 0 12 6.5zm0 9A3.5 3.5 0 1 1 15.5 12 3.5 3.5 0 0 1 12 15.5z" />
    </svg>
  </label>
</template>