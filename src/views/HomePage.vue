<template>
  <!-- Whats New Start -->
  <section class="whats-news-area pt-50 pb-20">
    <div class="container">
      <div class="row">
        <div class="col-lg-12">
          <div class="row d-flex justify-content-between">
            <div class="col-lg-2 col-md-3">
              <div class="section-tittle mb-30">
                <h3>Whats New</h3>
              </div>
            </div>
            <div class="col-lg-7 col-md-9">
              <div class="properties__button">
                <!--Nav Button  -->
                <nav>
                  <div class="nav nav-tabs" id="nav-tab" role="tablist">
                    <a
                      class="nav-item nav-link"
                      :class="{ active: activeCategoryId === null }"
                      id="nav-home-tab"
                      data-toggle="tab"
                      href="#"
                      role="tab"
                      aria-controls="nav-home"
                      aria-selected="true"
                      @click.prevent="selectedCategory(null)"
                      >All</a
                    >
                    <a
                      class="nav-item nav-link"
                      id="nav-profile-tab"
                      data-toggle="tab"
                      href="#"
                      role="tab"
                      aria-controls="nav-profile"
                      aria-selected="false"
                      v-for="category in categoryList"
                      :class="{ active: activeCategoryId === category.id }"
                      :key="category.id"
                      @click.prevent="selectedCategory(category.id)"
                      >{{ category.name }}</a
                    >
                  </div>
                </nav>
                <!--End Nav Button  -->
              </div>
            </div>
            <div class="col-lg-3 d-flex mt-1">
              <form @submit.prevent>
                <div class="input-group">
                  <input
                    type="text"
                    class="form-control"
                    name="searchKey"
                    id="searchKey"
                    v-model="searchKey"
                    @keyup.enter="postSearch()"
                  />
                  <button @click="postSearch()" class="border-0">
                    <i class="fas fa-search ms-2 mt-1 text-info"></i>
                  </button>
                  <button class="border-0">
                    <i
                      @click="clearSearch()"
                      class="fas fa-sync ms-2 mt-1 text-info"
                    ></i>
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div class="row">
            <!-- loading status -->
            <div
              class="d-flex justify-content-center align-items-center"
              v-if="loadingStatus"
            >
              <div class="spinner-border" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>
            </div>
            <div class="col-12" v-else>
              <!-- Nav Card -->
              <div class="tab-content" id="nav-tabContent">
                <!-- card one -->
                <div
                  class="tab-pane fade show active"
                  id="nav-home"
                  role="tabpanel"
                  aria-labelledby="nav-home-tab"
                >
                  <div class="whats-news-caption">
                    <div
                      class="row d-flex justify-content-center align-items-center"
                      style="height: 300px"
                      v-if="postlist.length <= 0"
                    >
                      <h3 class="text-center text-secondary">No Posts here!</h3>
                    </div>
                    <div class="row" v-else>
                      <div
                        class="col-lg-6 col-md-6"
                        v-for="post in postlist"
                        :key="post.id"
                        @click="newsDetail(post.id)"
                      >
                        <div class="single-what-news mb-100">
                          <div class="what-img">
                            <img
                              :src="post.image"
                              width="300"
                              height="400"
                              alt=""
                              class="img-rounded"
                            />
                          </div>
                          <div class="what-cap">
                            <span class="color1">{{ post.title }}</span>
                            <h4>
                              <!-- <a :href="newsDetailForDesc(post.id)">{{
                                truncate(post.description, 120)
                              }}</a> -->
                              <router-link
                                :to="{
                                  name: 'newsdetail',
                                  query: { id: post.id },
                                }"
                              >
                                {{ truncate(post.description, 120) }}
                              </router-link>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <!-- End Nav Card -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- Whats New End -->

  <!--Start pagination -->
  <div class="pagination-area pb-45 text-center">
    <div class="container">
      <div class="row">
        <div class="col-xl-12">
          <div class="single-wrap d-flex justify-content-center">
            <nav aria-label="Page navigation example">
              <ul class="pagination justify-content-start">
                <li class="page-item">
                  <a class="page-link" href="details.html"
                    ><span class="flaticon-arrow roted"></span
                  ></a>
                </li>
                <li class="page-item active">
                  <a class="page-link" href="details.html">01</a>
                </li>
                <li class="page-item">
                  <a class="page-link" href="details.html">02</a>
                </li>
                <li class="page-item">
                  <a class="page-link" href="details.html">03</a>
                </li>
                <li class="page-item">
                  <a class="page-link" href="details.html"
                    ><span class="flaticon-arrow right-arrow"></span
                  ></a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- End pagination  -->
</template>
<script src="../js/homepage.js"></script>
