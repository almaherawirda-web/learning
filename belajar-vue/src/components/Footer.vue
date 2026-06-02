<script setup>
  import {ref} from 'vue'
  // const years = ref('2026')
  const href = ("https://scrimbs.com")
</script>

<template>
    <footer>
      <!-- v-bind: ini buat atribut html, jadi kalau text biasa aja gausah -->
      <!-- kalau mau lebih singkat dari v-bind: ini bisa dijadiin ":" aja -->
      Created by <a :href="href"><span>Profesor Pickle</span></a> &copy; 2025
    </footer>
</template>

<style scoped>
 footer{
    position: fixed;
    margin: 0 auto;
    bottom: 0;
    text-align: center;
    padding-bottom: 20px;
    color: blue;
  }

  span{
    font-family: cursive;
  }
</style>
