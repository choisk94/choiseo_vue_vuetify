<template>
  <v-app>
    <header-bar></header-bar>
    <side-bar></side-bar>
    <v-main>
      <v-container>
        <h1 class="my-0">Main Content</h1>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import HeaderBar from "./components/HeaderBar.vue";
import SideBar from "./components/SideBar.vue";
</script>

<style scoped></style>
