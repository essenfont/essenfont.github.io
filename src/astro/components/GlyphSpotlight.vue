<script setup lang="ts">
/**
 * GlyphSpotlight — the 8-card rare-script carousel, restored from the
 * pre-Astro Vue home page (src/pages/HomePage.vue). Cards auto-rotate
 * every 4.5s; hovering or focusing a card selects it and restarts the
 * timer. Each card links to its /unicode/char/<hex> page (padded,
 * uppercase hex — the canonical form).
 */
import { ref, onMounted, onUnmounted } from 'vue'

interface Spotlight {
  glyph: string
  hex: string
  name: string
  donor: string
  block: string
}

const SPOTLIGHTS: Spotlight[] = [
  { glyph: '𓀀', hex: '13000', name: 'Egyptian Hieroglyph A001', donor: 'UniHieroglyphica', block: 'Egyptian Hieroglyphs' },
  { glyph: '𐤀', hex: '10900', name: 'Phoenician Letter Alaph', donor: 'Lentariso', block: 'Phoenician' },
  { glyph: 'ꙮ', hex: 'A66E', name: 'Cyrillic Multiocular O', donor: 'Noto Sans', block: 'Cyrillic Extended-B' },
  { glyph: 'ᚱ', hex: '16B1', name: 'Runic Letter Raido', donor: 'Noto Sans Runic', block: 'Runic' },
  { glyph: '𝕏', hex: '1D54F', name: 'Mathematical Double-Struck X', donor: 'Noto Sans Math', block: 'Mathematical Alphanumeric' },
  { glyph: '𐌰', hex: '10330', name: 'Gothic Letter Ahsa', donor: 'Noto Sans Gothic', block: 'Gothic' },
  { glyph: '𐐗', hex: '10417', name: 'Deseret Letter Long E', donor: 'Noto Sans Deseret', block: 'Deseret' },
  { glyph: '𐒀', hex: '10480', name: 'Osmanya Letter A', donor: 'Noto Sans Osmanya', block: 'Osmanya' },
]

const spotlightIndex = ref(0)
let spotlightTimer: ReturnType<typeof setInterval> | null = null

function setSpotlight(i: number) {
  spotlightIndex.value = i
  if (spotlightTimer) {
    clearInterval(spotlightTimer)
    spotlightTimer = null
  }
  startSpotlight()
}

function startSpotlight() {
  spotlightTimer = setInterval(() => {
    spotlightIndex.value = (spotlightIndex.value + 1) % SPOTLIGHTS.length
  }, 4500)
}

onMounted(() => startSpotlight())
onUnmounted(() => {
  if (spotlightTimer) clearInterval(spotlightTimer)
})
</script>

<template>
  <div class="spotlight-stage">
    <a
      v-for="(s, i) in SPOTLIGHTS"
      :key="s.hex"
      :href="`/unicode/char/${s.hex}`"
      class="spotlight-card"
      :class="{ active: i === spotlightIndex }"
      @mouseenter="setSpotlight(i)"
      @focus="setSpotlight(i)"
    >
      <span class="spotlight-glyph">{{ s.glyph }}</span>
      <span class="spotlight-name">{{ s.name }}</span>
      <span class="spotlight-meta">
        <code>U+{{ s.hex }}</code>
        <span class="spotlight-donor">{{ s.donor }}</span>
      </span>
    </a>
  </div>
</template>

<style scoped>
.spotlight-stage {
  margin-top: 1.5rem;
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding: 1rem 2rem 2rem;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}
.spotlight-card {
  flex: 0 0 200px;
  scroll-snap-align: start;
  background: var(--ef-surface);
  border: 1px solid var(--ef-rule);
  border-radius: 6px;
  padding: 1.5rem 1.25rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s;
  opacity: 0.55;
}
.spotlight-card:hover {
  transform: translateY(-3px);
  border-color: var(--ef-accent);
}
.spotlight-card.active {
  opacity: 1;
  border-color: var(--ef-accent);
  box-shadow: 0 4px 16px var(--ef-accent-muted);
  background: var(--ef-accent-soft);
}
.spotlight-glyph {
  font-family: var(--spec-font-glyph), var(--spec-font-display);
  font-size: 5rem;
  line-height: 1;
  color: var(--ef-text);
  text-align: center;
  margin: 0.5rem 0;
}
.spotlight-name {
  font-family: var(--spec-font-display);
  font-size: 0.95rem;
  font-weight: 400;
  color: var(--ef-text);
  line-height: 1.3;
}
.spotlight-meta {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  margin-top: auto;
}
.spotlight-meta code {
  font-family: var(--spec-font-mono);
  font-size: 0.74rem;
  color: var(--ef-accent);
  background: var(--ef-accent-muted);
  padding: 0.1em 0.4em;
  border-radius: 2px;
  align-self: flex-start;
}
.spotlight-donor {
  font-family: var(--spec-font-mono);
  font-size: 0.7rem;
  color: var(--ef-text-2);
  opacity: 0.8;
}
</style>
