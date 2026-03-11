<script>
import AppCounter from '../components/AppCounter.vue';
import NumbersList from '../components/NumbersList.vue';
import NumberForm from '../components/NumberForm.vue';
import AppLayout from '../components/AppLayout.vue';

export default {
  components: {
    AppCounter,
    NumbersList,
    NumberForm,
    AppLayout,
  },
  data() {
    return {
      message: 'Hello World',
      id: 'title',
      list: [0, 1, 2, 3, 4],
      inputText: "Hello"
    }
  },
  methods: {
    addNumber(value) {
      this.list.push(value);
    },
  },
}
</script>

<template>
    <div id="app">
      <h1 :id="id">{{ message.toUpperCase() }}</h1>

      <div>
        <input type="text" v-model="inputText">
        <p> {{ inputText }} </p>
      </div>

      <AppCounter></AppCounter>
      <NumberForm @add-number="addNumber"></NumberForm>
      <NumbersList :numbers="list"></NumbersList>
      <AppLayout>
        <template v-slot:header>Charlie</template>
        <template v-slot:footer>Kirk</template>
      </AppLayout>
      <PokemonList />
    </div>
</template>

<style scoped></style>
