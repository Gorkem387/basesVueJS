<script setup>
defineProps({
    numbers: {
        type: Array,
        required: true,
    }
})
</script>

<template>
    <ul>
        <li v-for="(number, index) in numbers" :key="index">
            {{ number }}
        </li>
    </ul>
</template>