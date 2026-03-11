<script setup>
  import { useCounterStore } from '@/stores/UseCounterStore';

  const { counterGlobal, incrementGlobal } = useCounterStore()
</script>

<template>
  <h1>App</h1>
  <nav>
    <router-link to="/">Accueil</router-link>
    <router-link to="/pokedex">Pokedex</router-link>
    <p>{{ counterGlobal }}</p>
    <button @click="incrementGlobal">Increment</button>
  </nav>
  <router-view></router-view>
</template>