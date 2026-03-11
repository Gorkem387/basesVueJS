<script setup>

import { ref, watch, computed } from 'vue'
import { useRouter } from 'vue-router'

const { push } = useRouter()

const count = ref(0)

function increment() {
  count.value++
}

watch(count, (newValue) => {
  if (newValue === 20) {
    push(`/pokemon/${count.value}`)
  }
})
  
const countParity = computed(() => {
  return count.value % 2 === 0 ? "Pair" : "Impair";
})

</script>

<template>
  <div>
    <p>{{ count }}</p>
    <p>{{ countParity }}</p>
    <button @click="increment">Incrémenter</button>
  </div>
</template>