<template>
  <AppHeader />
  <main>
    <router-view />
  </main>
</template>
<script>
import { defineComponent } from "vue";
import AppHeader from "./components/AppHeader.vue";
export default defineComponent({
  name: "App",
  components: {
    AppHeader,
  },
});
</script>
