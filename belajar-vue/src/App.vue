<script setup>
  import Header from '@/components/Header.vue'
  import Main from '@/components/Main.vue' //ini buat import dari Main vue file
  import Footer from '@/components/Footer.vue'

  import cat3 from '@/assets/images/cat3.jpg'
</script>

<template>
  <div>
    <section>
      <!-- manggil image linked dari /public folder -->
      <!-- ini cocok dipake buat large/static assets yang ngga butuh optimations, contoh pdf -->
      <img src="/images/cat.jpg" alt="">
    </section>

    <section>
      <!-- manggil image linked dari /assets folder relative-->
      <!-- ini cocok dipake buat assets kecil, contoh logo -->
      <img src="@/assets/images/cat2.jpg" alt="">
    </section>

     <section>
      <!-- import assets into component-->
      <!-- ini cocok dipake buat dynamic image, contoh foto produk -->
      <img :src="cat3" alt="">
    </section>

    <!-- kalau habis import file vue jangan lupa di render gini sesuai file yang di import -->
    <Main/> 
    <Footer/>
    <Header/>
  </div>
</template>

<style scoped>
 
</style>