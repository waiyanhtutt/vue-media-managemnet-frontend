<template>
  <div class="col-md-6 mx-auto my-3">
    <div
      class="alert alert-danger d-flex align-items-center"
      v-if="validationStatus"
      role="alert"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="currentColor"
        class="bi bi-exclamation-triangle-fill flex-shrink-0 me-2"
        viewBox="0 0 16 16"
        role="img"
        aria-label="Warning:"
      >
        <path
          d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
        />
      </svg>
      <div>Your Credentials Does not Match!</div>
    </div>
    <form @submit.prevent class="p-3">
      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input type="email" class="form-control" v-model="usersData.email" />
      </div>

      <div class="mb-3">
        <label for="password" class="form-label">Password</label>
        <input
          type="password"
          class="form-control"
          v-model="usersData.password"
          autocomplete="off"
        />
      </div>

      <button @click.prevent="uerLogin()" class="btn btn-primary btn-sm">
        Login
      </button>
    </form>
  </div>
</template>

<script>
import axios from "axios";
import { mapGetters } from "vuex";

export default {
  name: "LoginPage",
  data() {
    return {
      usersData: {
        email: "",
        password: "",
      },
      validationStatus: false,
    };
  },
  methods: {
    async uerLogin() {
      //   console.log(this.usersData.email);
      //   console.log(this.usersData.password);

      try {
        const response = await axios.post(
          "http://127.0.0.1:8000/api/users/login",
          this.usersData,
        );
        console.log(response.data.data);
        // console.log(response.data.token);

        if (
          response.data.status == 401 ||
          this.usersData.email == "" ||
          this.usersData.password == ""
        ) {
          this.validationStatus = true;
        }

        if (response.data.token !== null && response.data.token !== undefined) {
          this.validationStatus = false;
          this.$store.dispatch("accountLogin", response.data.token);
          this.$store.dispatch("setUserData", response.data.data);

          this.$router.push({
            name: "homepage",
          });
        }
      } catch (err) {
        this.validationStatus = true;
        console.log(err);
      }
    },

    // getToken() {
    //   console.log(this.setToken);
    //   console.log(this.setUserData);
    // },
  },

  computed: {
    ...mapGetters(["setToken", "setUserData"]),
  },
};
</script>
