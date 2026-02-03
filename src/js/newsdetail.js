import axios from "axios";
import { mapGetters } from "vuex";

// Method 1
// export default {
//   name: "NewsDetail",
//   data() {
//     return {
//       newId: "",
//       showPost: {},
//     };
//   },

//   methods: {
//     async newDeatil(id) {
//       const response = await axios.get(`http://127.0.0.1:8000/api/posts/${id}`);
//       //   console.log(response.data.data.image);
//       response.data.data.image !== null
//         ? (response.data.data.image =
//             "http://localhost/media-management-app/public/" +
//             response.data.data.image)
//         : "http://localhost/media-management-app/public/img/defaultphoto.png";

//       this.showPost = response.data.data;
//     },

//     back() {
//       history.back();
//     },
//   },

//   mounted() {
//     this.newId = this.$route.params.newId;
//     this.newDeatil(this.newId);
//   },
// };
export default {
  name: "NewsDetail",
  data() {
    return {
      showPost: {},
      loadingStatus: false,
      // allPost: [],
      count: 0,
    };
  },

  methods: {
    // async getAllPost() {
    //   try {
    //     const response = await axios.get(
    //       "http://127.0.0.1:8000/api/posts/list",
    //     );
    //     console.log(response.data.data.length);
    //     for (let i = 0; i < response.data.data.length; i++) {
    //       // console.log(response.data.data[i].image);
    //       if (response.data.data[i].image !== null) {
    //         response.data.data[i].image =
    //           // "http://localhost:8000/" + response.data.data[i].image;
    //           "http://localhost/media-management-app/public/" +
    //           response.data.data[i].image;
    //       } else {
    //         response.data.data[i].image =
    //           "http://localhost/media-management-app/public/img/defaultphoto.png";
    //       }
    //     }
    //     this.allPost = response.data.data;
    //   } catch (err) {
    //     console.error(err);
    //   }
    // },

    async newDeatil(id) {
      try {
        this.loadingStatus = true;
        const response = await axios.get(
          "http://127.0.0.1:8000/api/posts/detail",
          {
            params: { id },
          },
        );
        //   console.log(response.data.data);
        response.data.data.image !== null
          ? (response.data.data.image =
              "http://localhost/media-management-app/public/" +
              response.data.data.image)
          : "http://localhost/media-management-app/public/img/defaultphoto.png";

        this.showPost = response.data.data;
      } catch (err) {
        console.log(err);
      } finally {
        this.loadingStatus = false;
      }
    },

    async viewCount() {
      let actionLogData = {
        user_id: this.setUserData.id,
        post_id: this.$route.query.id,
      };

      try {
        const response = await axios.post(
          "http://127.0.0.1:8000/api/actionlogs/viewcount",
          actionLogData,
        );
        console.log(response.data.view_count);
        this.count = response.data.view_count;
      } catch (err) {
        console.log(err);
      }
    },

    back() {
      history.back();
    },
  },

  computed: {
    ...mapGetters(["setUserData"]),
  },

  mounted() {
    let id = this.$route.query.id;

    this.newDeatil(id);

    // console.log(this.setUserData.id);
    // this.getAllPost();
    this.viewCount();
  },
};
