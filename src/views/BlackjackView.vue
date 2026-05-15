<script setup>
import IconButton from '@/components/IconButton.vue'
import { Plus, Hand, GitFork, ChevronRight } from 'lucide-vue-next'
import { ref } from 'vue'

const numPlayers = ref(1)
</script>

<template>
  <div class="container">
    <div class="game-board">
      <div class="dealer">Hello</div>
      <div class="player-hands">
        <div class="player-hand" v-for="n in numPlayers" :key="n">Player {{ n }}</div>
      </div>
    </div>
    <div class="button-group">
      <IconButton label="Hit" :icon="Plus" variant="primary" />
      <IconButton label="Stand" :icon="Hand" variant="secondary" />
      <IconButton label="Double" :icon="GitFork" variant="tertiary" />
      <IconButton label="Split" :icon="ChevronRight" variant="quaternary" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/css/theme.scss' as theme;
.game-board {
  margin-top: 2rem;
  flex-grow: 1;
  min-width: 75vw;
  background-color: theme.$darkest-background;
  color: theme.$color-text;
  padding: 2rem;
  border-radius: 0.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem;
  margin: 0.5rem 0;
}

.player-hands {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
}
</style>
