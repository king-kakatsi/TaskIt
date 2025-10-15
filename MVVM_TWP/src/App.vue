<script setup>
import { RouterView } from 'vue-router';
import HeaderComponent from './components/HeaderComponent.vue';
import FooterComponent from './components/FooterComponent.vue';
</script>

<template>

  <HeaderComponent />

  <main class="main-content container mt-4 " >

    <RouterView class="overflow-hidden"/>

  </main>

  <FooterComponent />

</template>

<style scoped>

</style>
