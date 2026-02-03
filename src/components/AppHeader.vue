<template>
  <header>
    <!-- Header Start -->
    <div class="header-area">
      <div class="main-header">
        <div class="header-top black-bg d-none d-md-block">
          <div class="container">
            <div class="col-xl-12">
              <div
                class="row d-flex justify-content-between align-items-center"
              >
                <div class="header-info-left">
                  <ul>
                    <li>
                      <img src="assets/img/icon/header_icon1.png" alt="" />34ºc,
                      Sunny
                    </li>
                    <li>
                      <img
                        src="assets/img/icon/header_icon1.png"
                        alt=""
                      />Tuesday, 18th June, 2019
                    </li>
                  </ul>
                </div>
                <div class="header-info-right">
                  <ul class="header-social">
                    <li>
                      <a href="details.html"><i class="fab fa-twitter"></i></a>
                    </li>
                    <li>
                      <a href="details.html"
                        ><i class="fab fa-instagram"></i
                      ></a>
                    </li>
                    <li>
                      <a href="details.html"
                        ><i class="fab fa-pinterest-p"></i
                      ></a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="header-mid d-none d-md-block">
          <div class="container">
            <div class="row d-flex align-items-center">
              <!-- Logo -->
              <div class="col-xl-3 col-lg-3 col-md-3">
                <div class="logo">
                  <a href="index.html"
                    ><img src="assets/img/logo/logo.png" alt=""
                  /></a>
                </div>
              </div>
              <div class="col-xl-9 col-lg-9 col-md-9">
                <div class="header-banner f-right">
                  <img src="assets/img/hero/header_card.jpg" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="header-bottom header-sticky">
          <div class="container">
            <div class="row align-items-center">
              <div class="col-xl-8 col-lg-8 col-md-8 header-flex">
                <!-- sticky -->
                <div class="sticky-logo">
                  <a href="index.html"
                    ><img src="assets/img/logo/logo.png" alt=""
                  /></a>
                </div>
                <!-- Main-menu -->
                <div class="main-menu d-none d-md-block">
                  <nav>
                    <ul id="navigation">
                      <li>
                        <router-link to="/">Home</router-link>
                      </li>
                      <!-- <li><a href="categori.html">Category</a></li>
                      <li><a href="about.html">About</a></li>
                      <li><a href="latest_news.html">Latest News</a></li>
                      <li><a href="contact.html">Contact</a></li> -->
                      <li>
                        <a href="#">Category</a>
                        <ul class="submenu">
                          <li
                            v-for="category in categoryList"
                            :key="category.id"
                          >
                            <a href="#" class="cursor-pointer">
                              {{ category.name }}
                            </a>
                          </li>
                          <!-- <li><a href="blog.html">Blog</a></li>
                          <li><a href="single-blog.html">Blog Details</a></li>
                          <li><a href="details.html">Categori Details</a></li> -->
                        </ul>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
              <div class="col-md-4">
                <SearchBox />
              </div>

              <!-- Mobile Menu -->
              <div class="col-12">
                <div class="mobile_menu d-block d-md-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Header End -->
  </header>
</template>

<script>
import { defineComponent } from "vue";
import axios from "axios";
import SearchBox from "./SearchBox.vue";
// import { mapGetters, mapState } from "vuex";
export default defineComponent({
  name: "AppHeader",
  components: {
    SearchBox,
  },

  data() {
    return {
      categoryList: [],
    };
  },

  // computed: {
  //   ...mapGetters(["posts"]),
  //   ...mapState(["postlist"]),
  // },

  mounted() {
    this.getCategory();
  },

  methods: {
    async getCategory() {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/categories",
        );
        // console.log(response.data.data);
        this.categoryList = response.data.data;
      } catch (err) {
        console.error(err);
      }
    },

    // async categoryFilter(categoryId) {
    //   await this.$store.dispatch("filterByCategory", categoryId);
    //   console.log(this.posts);
    // },
  },
});
</script>
