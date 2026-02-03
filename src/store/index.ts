import { createStore } from 'vuex'
import axios from "axios";
export default createStore({
  state: {
    postlist: [],
    userData: {},
    userToken : localStorage.getItem("user_token") || ""
  },
  getters: {
    posts: (state) => state.postlist,
    setToken: (state) => state.userToken,
    setUserData : (state)=> state.userData
  },
  mutations: {
    SET_POST_LIST(state, posts) {
      state.postlist = posts;
    },

    SET_TOKEN_LIST(state, tokenValue) {
      state.userToken = tokenValue;
    },

    SET_USERDATA(state, userDataValue) {
      state.userData = userDataValue;
    }
  },
  actions: {
    async filterByCategory({ commit }, categoryId) {
       try {
        const response = await axios.post(
          "http://127.0.0.1:8000/api/categories/filter",
          { filterKey: categoryId}
        );
         const posts = response.data.data.data;
        // ဒီလိုလည်း ရ (method 2)
        posts.forEach((post) => {
          post.image = post.image
            ? "http://localhost/media-management-app/public/" + post.image
            : "http://localhost/media-management-app/public/img/defaultphoto.png";
        });
         commit("SET_POST_LIST", posts);
      } catch (err) {
        console.log(err);
      }
    },
    // For Category Filter
    // async getAllPosts({ commit }) {
    //   const response = await axios.get(
    //     "http://127.0.0.1:8000/api/posts/list"
    //   );

    //   const posts = response.data.data;

    //   posts.forEach(post => {
    //     post.image = post.image
    //       ? "http://localhost/media-management-app/public/" + post.image
    //       : "http://localhost/media-management-app/public/img/defaultphoto.png";
    //   });

    //   commit("SET_POST_LIST", posts);
    // },

    accountLogin({ commit }, value) {
      localStorage.setItem("user_token", value);
      commit("SET_TOKEN_LIST", value);
    },

    // ဒီလိုလည်း ရေးလို့ရ
    setUserData: ({ commit }, value) => commit("SET_USERDATA", value),
    logout({ commit }) {
      localStorage.removeItem("user_token");
      commit("SET_TOKEN_LIST", "");
      commit("SET_USERDATA", {});
    }
  },
  modules: {
  }
})
