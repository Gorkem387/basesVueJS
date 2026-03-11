<script setup>

import { useFetch } from '@/composables/UseFetch'
import { useCounterStore } from '@/stores/UseCounterStore';

const { counterLocal, incrementLocal } = useCounterStore()

const { data: pokedex, loading, error } = useFetch("https://pokeapi.co/api/v2/pokemon?limit=100")

</script>


<template>
    <p>{{ counterLocal }}</p>
    <button @click="incrementLocal">Increment</button>
    <p v-if="error" style="color:red;"> {{ error }}</p>
    <p v-if="loading">Chargement...</p>
    <ul v-else>
        <li v-for="pokemon in pokedex.results" :key="pokemon.name">
            {{ pokemon.name  }}
        </li>
    </ul>    
</template>