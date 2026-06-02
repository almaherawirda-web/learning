<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function pindahHalaman() {
    router.push({ name: 'about'})
}
</script>

<template>
    <div>
        <h1>Home Page</h1>

        <button @click="pindahHalaman">
            ke About
        </button>
    </div>
</template>
