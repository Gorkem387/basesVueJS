import { ref } from 'vue'

const counterGlobal = ref(0)

export function useCounterStore() {
    const counterLocal = ref(0)
    function incrementGlobal() {
        counterGlobal.value++
    }

    function incrementLocal() {
        counterLocal.value++
    }

    return {
        counterGlobal,
        counterLocal, 
        incrementGlobal,
        incrementLocal,
    }
}