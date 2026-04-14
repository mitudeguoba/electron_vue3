<template>
  <div class="app">
    <Home />
  </div>
</template>
<script setup lang="ts">
  import Home from './pages/home.vue'
</script>
<style scoped lang="scss">
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  .app {
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    display: flex;
  }
 </style>
