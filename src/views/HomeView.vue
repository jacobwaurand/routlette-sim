<script setup>
import { ref } from 'vue'
import router from '@/router'

const gameCode = ref('')

function joinGame() {
  console.log('Joining game with code:', gameCode.value)
  router.push(`/blackjack/${gameCode.value}`)
}
</script>

<template>
  <div class="container">
    <input type="text" placeholder="Enter your game code..." v-model="gameCode" />
    <button @click="joinGame">Join Game</button>
  </div>
</template>

<style lang="scss" scoped>
@use '@/css/theme.scss' as theme;
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
}

input {
  padding: 15px;
  border-radius: 4px;
  border: none;
  width: 15%;
  box-sizing: border-box;
  background-color: theme.$darkest-background;
  color: theme.$color-text;
  text-align: center;
}

input:focus {
  outline: 1px solid theme.$color-primary;
}

button {
  margin-top: 0.5rem;
  padding: 15px;
  border-radius: 4px;
  border: none;
  width: 15%;
  box-sizing: border-box;
  background-color: theme.$color-primary;
  color: theme.$color-text-secondary;
}

button:hover {
  background-color: theme.$color-primary;
  filter: brightness(1.2);
}
</style>
