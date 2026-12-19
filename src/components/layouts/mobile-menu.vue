<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';

interface NavLink {
  href: string;
  label: string;
}

withDefaults(
  defineProps<{
    links: NavLink[];
    menuLabel?: string;
    closeLabel?: string;
  }>(),
  { menuLabel: 'Menu', closeLabel: 'Fermer le menu' }
);

const open = ref(false);
const closeBtn = ref<HTMLButtonElement | null>(null);
const openBtn = ref<HTMLButtonElement | null>(null);

const close = () => (open.value = false);

// Échap ferme le menu
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && open.value) close();
};

// Bloque le scroll de la page quand le menu est ouvert, gère le focus
watch(open, async (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : '';
  if (isOpen) {
    await nextTick();
    closeBtn.value?.focus();
  } else {
    openBtn.value?.focus();
  }
});

onMounted(() => document.addEventListener('keydown', onKeydown));

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown);
  document.body.style.overflow = '';
});
</script>

<template>
  <div class="md:hidden">
    <!-- Bouton burger -->
    <button
      ref="openBtn"
      type="button"
      class="btn btn-ghost btn-sm btn-square"
      :aria-label="menuLabel"
      aria-haspopup="dialog"
      aria-controls="mobile-menu"
      :aria-expanded="open"
      @click="open = true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
        aria-hidden="true"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>

    <!-- Fond assombri -->
    <Transition
      enter-active-class="transition-opacity duration-200 motion-reduce:transition-none"
      leave-active-class="transition-opacity duration-200 motion-reduce:transition-none"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-show="open"
        class="fixed inset-0 z-50 bg-black/50"
        aria-hidden="true"
        @click="close"
      />
    </Transition>

    <!-- Panneau plein écran en hauteur -->
    <Transition
      enter-active-class="transition-transform duration-200 ease-out motion-reduce:transition-none"
      leave-active-class="transition-transform duration-200 ease-in motion-reduce:transition-none"
      enter-from-class="translate-x-full"
      leave-to-class="translate-x-full"
    >
      <aside
        v-show="open"
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        :aria-label="menuLabel"
        class="fixed top-0 right-0 z-50 flex h-dvh w-72 max-w-[85vw] flex-col bg-base-100 border-l border-base-300 shadow-xl"
      >
        <div class="flex items-center justify-end px-3 h-16 border-b border-base-300">
          <button
            ref="closeBtn"
            type="button"
            class="btn btn-ghost btn-sm btn-square"
            :aria-label="closeLabel"
            @click="close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav class="flex-1 overflow-y-auto p-2">
          <ul class="menu menu-lg w-full gap-1">
            <li v-for="link in links" :key="link.href">
              <a :href="link.href" @click="close">{{ link.label }}</a>
            </li>
          </ul>
        </nav>
      </aside>
    </Transition>
  </div>
</template>