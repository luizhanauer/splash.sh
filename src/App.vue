<template>
  <div class="min-h-screen w-full bg-[#0B1120]">
    <MotdBuilder />
  </div>
</template>

<script setup lang="ts">
import MotdBuilder from './components/MotdBuilder.vue'
</script>

<style>
@import './style.css';

html, body { 
  margin: 0; 
  padding: 0; 
  min-height: 100%; 
  background-color: #0B1120;
}
</style>