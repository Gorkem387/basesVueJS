<script setup>
import { useRoute } from 'vue-router'

const {params} = useRoute()

</script>

<template>
    <h1>Pokemon</h1>
    <p>{{  params.id }}</p>
</template>