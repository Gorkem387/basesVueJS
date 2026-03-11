import HomePage from "./pages/HomePage.vue"
import PokedexPage from "./pages/PokedexPage.vue"
import PokemonPage from "./pages/PokemonPage.vue"
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        component: HomePage,
    },
    {
        path: '/pokedex',
        component: PokedexPage
    },
    {
        path: '/pokemon/:id',
        component: PokemonPage,
        name: 'pokemon'
    },
]

export const router = createRouter({
    history: createWebHistory(),
    routes
})