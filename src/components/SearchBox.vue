<template>
  <div class="row d-flex justify-content-end">
    <div class="col text-end">
      <div v-if="!isAuthenticated">
        <router-link to="/loginpage" class="text-primary"
          ><i class="fa-solid fa-arrow-right-to-bracket"></i>Login</router-link
        >
      </div>

      <div v-else>
        <a class="text-primary" style="cursor: pointer" @click="logoutPage()"
          ><i class="fa-solid fa-arrow-right-to-bracket"></i>Logout</a
        >
      </div>
    </div>
    <!-- <div class="col-auto">
      <router-link class="text-primary"
        ><i class="fa-regular fa-address-card me-1"></i>Register</router-link
      >
    </div> -->
  </div>
</template>

<script>
export default {
  name: "SearchBox",
  computed: {
    isAuthenticated() {
      return !!this.$store.getters.setToken;
    },
  },
  methods: {
    logoutPage() {
      this.$store.dispatch("logout");
      this.$router.push({
        name: "loginpage",
      });
    },
  },
};
</script>
