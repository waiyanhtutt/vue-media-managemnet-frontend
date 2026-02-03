<template>
  <div>
    <main>
      <!-- About US Start -->
      <div class="about-area">
        <div class="container">
          <!-- Hot Aimated News Tittle-->
          <div class="row">
            <div class="col-lg-12">
              <div class="trending-tittle">
                <strong class="me-3">Trending now</strong>
                <!-- <p>Rem ipsum dolor sit amet, consectetur adipisicing elit.</p> -->
                <div class="row align-items-center mb-3">
                  <span><i class="fas fa-eye me-2"></i>{{ count }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-lg-8">
              <!-- loading status -->
              <div
                class="d-flex justify-content-center align-items-center"
                v-if="loadingStatus"
              >
                <div class="spinner-border" role="status">
                  <span class="visually-hidden">Loading...</span>
                </div>
              </div>
              <!-- Trending Tittle -->
              <div class="about-right mb-90" v-else>
                <div class="about-img">
                  <img :src="showPost.image" alt="" />
                </div>
                <div class="section-tittle mb-30 pt-30">
                  <h3>{{ showPost.title }}</h3>
                </div>
                <div class="about-prea">
                  <p class="about-pera1 mb-25">
                    {{ showPost.description }}
                  </p>
                </div>
                <div class="social-share pt-30">
                  <div class="section-tittle">
                    <h3 class="mr-20">Share:</h3>
                    <ul>
                      <li>
                        <a href="#"
                          ><img src="/assets/img/news/icon-ins.png" alt=""
                        /></a>
                      </li>
                      <li>
                        <a href="#"
                          ><img src="/assets/img/news/icon-fb.png" alt=""
                        /></a>
                      </li>
                      <li>
                        <a href="#"
                          ><img src="/assets/img/news/icon-tw.png" alt=""
                        /></a>
                      </li>
                      <li>
                        <a href="#"
                          ><img src="/assets/img/news/icon-yo.png" alt=""
                        /></a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div class="row">
                <div class="col-lg-8">
                  <div class="form-group">
                    <button
                      type="button"
                      class="button button-contactForm boxed-btn mb-3"
                      @click="back()"
                    >
                      Back
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-lg-4">
              <!-- Section Tittle  -->
              <div class="section-tittle mb-40">
                <h3>Follow Us</h3>
              </div>
              <!-- Flow Socail -->
              <div class="single-follow mb-45">
                <div class="single-box">
                  <div class="follow-us d-flex align-items-center">
                    <div class="follow-social">
                      <a href="#"
                        ><img src="/assets/img/news/icon-fb.png" alt=""
                      /></a>
                    </div>
                    <div class="follow-count">
                      <span>8,045</span>
                      <p>Fans</p>
                    </div>
                  </div>
                  <div class="follow-us d-flex align-items-center">
                    <div class="follow-social">
                      <a href="#"
                        ><img src="/assets/img/news/icon-tw.png" alt=""
                      /></a>
                    </div>
                    <div class="follow-count">
                      <span>8,045</span>
                      <p>Fans</p>
                    </div>
                  </div>
                  <div class="follow-us d-flex align-items-center">
                    <div class="follow-social">
                      <a href="#"
                        ><img src="/assets/img/news/icon-ins.png" alt=""
                      /></a>
                    </div>
                    <div class="follow-count">
                      <span>8,045</span>
                      <p>Fans</p>
                    </div>
                  </div>
                  <div class="follow-us d-flex align-items-center">
                    <div class="follow-social">
                      <a href="#"
                        ><img src="/assets/img/news/icon-yo.png" alt=""
                      /></a>
                    </div>
                    <div class="follow-count">
                      <span>8,045</span>
                      <p>Fans</p>
                    </div>
                  </div>
                </div>
              </div>
              <!-- New Poster -->
              <div class="news-poster d-none d-lg-block">
                <img src="/assets/img/news/news_card.jpg" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- About US End -->
    </main>
  </div>
</template>

<script src="../js/newsdetail.js"></script>
