import axios from "axios";

export default {
  name: "HomePage",
  data() {
    return {
      // Method 1
      postlist: [],
      categoryList: [],
      searchKey: "",
      activeCategoryId: null,
      loadingStatus: false,
    };
  },

  mounted() {
    // Method 1
    this.getPost();
    this.getCategory();
    // For Category Filter
    // this.$store.dispatch("getAllPosts");
  },

  methods: {
    async getPost() {
      try {
        this.loadingStatus = true;
        const response = await axios.get(
          "http://127.0.0.1:8000/api/posts/list",
        );
        // console.log(response.data.data.length);
        for (let i = 0; i < response.data.data.length; i++) {
          // console.log(response.data.data[i].image);
          if (response.data.data[i].image !== null) {
            response.data.data[i].image =
              // "http://localhost:8000/" + response.data.data[i].image;
              "http://localhost/media-management-app/public/" +
              response.data.data[i].image;
          } else {
            response.data.data[i].image =
              "http://localhost/media-management-app/public/img/defaultphoto.png";
          }
        }
        this.postlist = response.data.data;
      } catch (err) {
        console.error(err);
      } finally {
        this.loadingStatus = false;
      }
    },

    async postSearch() {
      let search = {
        searchkey: this.searchKey,
      };

      try {
        const response = await axios.post(
          "http://127.0.0.1:8000/api/posts/search",
          search,
        );
        // console.log(response.data.data.data);

        let posts = response.data.data.data;
        // ဒီလိုလည်း ရ (method 2)
        posts.forEach((post) => {
          post.image = post.image
            ? "http://localhost/media-management-app/public/" + post.image
            : "http://localhost/media-management-app/public/img/defaultphoto.png";
        });
        this.postlist = posts;
      } catch (err) {
        console.log(err);
      }
    },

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

    async categoryFilter(categoryId) {
      let search = {
        filterKey: categoryId,
      };

      try {
        const response = await axios.post(
          "http://127.0.0.1:8000/api/categories/filter",
          search,
        );
        // console.log(response.data.data.data.length);
        for (let i = 0; i < response.data.data.data.length; i++) {
          // console.log(response.data.data.data[i].image);
          if (response.data.data.data[i].image !== null) {
            response.data.data.data[i].image =
              // "http://localhost:8000/" + response.data.data[i].image;
              "http://localhost/media-management-app/public/" +
              response.data.data.data[i].image;
          } else {
            response.data.data.data[i].image =
              "http://localhost/media-management-app/public/img/defaultphoto.png";
          }
        }
        this.postlist = response.data.data.data;
      } catch (err) {
        console.log(err);
      }
    },

    selectedCategory(categoryId) {
      this.searchKey = "";
      this.activeCategoryId = categoryId;
      if (categoryId === null) {
        this.getPost();
      } else {
        this.categoryFilter(categoryId);
      }
    },

    newsDetail(postId) {
      // console.log(postId);
      this.$router.push({
        name: "newsdetail",
        query: {
          id: postId,
        },
      });
    },

    truncate(text, length = 100) {
      if (!text) return;

      return text.length > length ? text.substring(0, length) + "..." : text;
    },

    clearSearch() {
      this.searchKey = "";
      this.activeCategoryId = null;
      this.getPost();
    },
  },
};
