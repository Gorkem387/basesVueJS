<script setup>

import { ref, defineEmits } from 'vue'

const emit = defineEmits(['add-number'])
const newNumber = ref(0)

function handleSubmit() {
    emit('add-number', newNumber.value)
}

</script>

<template>
    <form @submit.prevent="handleSubmit">
        <input type="number" v-model.number="newNumber"/>
        <button>Ajouter</button>
        <slot>garçon ville</slot>
    </form>
</template>