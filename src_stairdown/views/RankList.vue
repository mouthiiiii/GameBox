<script setup>
import { useRouter } from "vue-router";
import iconHome from "../assets/icon/home.svg"
import cloud1 from "../assets/stairsDown/material/cloud1.png";
import cloud2 from "../assets/stairsDown/material/cloud2.png";
import cloud3 from "../assets/stairsDown/material/cloud3.png";
import bgBottom from "../assets/stairsDown/material/background_bottom.png";

const router = useRouter()

function clickHome() {
    router.push('/')
}
</script>
<template>
  <div class="rank-list">
    <button class="btn-home" type="button" @click="clickHome">
        <img :src="iconHome" alt="">
    </button>
    
    <img class="cloud1" :src="cloud1" alt="" />
    <img class="cloud2" :src="cloud2" alt="" />
    <img class="cloud3" :src="cloud3" alt="" />
    <img class="bottom-bg" :src="bgBottom" alt="" />
  </div>
</template>
<style lang="scss" scoped>
.rank-list {
    width: 100%;
    height: 100vh;
    background: linear-gradient(to bottom, #2DBDEF 0, #60C6EE 50%, #8BD2F0 100%);
    .btn-home {
        padding-top: 24px;
        padding-left: 24px;
    }
    .cloud1,
    .cloud2,
    .cloud3 {
      position: absolute;
      z-index: 0;
    }
    .cloud1 {
      left: -100px;
      top: 870px;
      width: 457px;
      height: 261px;
    }
    .cloud2 {
      left: 398px;
      top: 1033px;
      width: 290px;
      height: 154px;
    }
    .cloud3 {
      left: 607px;
      top: 407px;
      width: 802px;
      height: 309px;
    }
    .bottom-bg {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
    }
}
</style>
