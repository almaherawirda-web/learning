<script setup>
  import Header from '@/components/Header.vue'
  import Main from '@/components/Main.vue' //ini buat import dari Main vue file
  import Footer from '@/components/Footer.vue'

  import cat3 from '@/assets/images/cat3.jpg'
</script>

<template>
  <div>
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/about">About</router-link>
    </nav>

    <router-view />


    <!-- kalau habis import file vue jangan lupa di render gini sesuai file yang di import -->
    <Main/> 
    <Footer/>
    <Header/>
  </div>
</template>

<style scoped>
 
</style>