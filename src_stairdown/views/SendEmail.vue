<script setup>
import { computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import iconHome from "../assets/icon/home.svg";
import cloud1 from "../assets/stairsDown/material/cloud1.png";
import cloud2 from "../assets/stairsDown/material/cloud2.png";
import cloud3 from "../assets/stairsDown/material/cloud3.png";
import bgBottom from "../assets/stairsDown/material/background_bottom.png";

const route = useRoute();
const router = useRouter();

const formattedCount = computed(() => {
  return route.query.score.toString().padStart(5, "0");
});

function clickHome() {
  router.push("/");
}

</script>
<template>
  <div class="send-email">
    <button class="btn-home" type="button" @click="clickHome">
      <img :src="iconHome" alt="" />
    </button>
    <div class="container">
      <div class="header">
        <div class="title">登入排行榜</div>
        <div class="content">
          <div class="content-wrapper">
            分數 {{ formattedCount }}
          </div>
        </div>
      </div>
      <div class="email-wrapper">
        
      </div>
    </div>
    <img class="cloud1" :src="cloud1" alt="" />
    <img class="cloud2" :src="cloud2" alt="" />
    <img class="cloud3" :src="cloud3" alt="" />
    <img class="bottom-bg" :src="bgBottom" alt="" />
  </div>
</template>
<style lang="scss" scoped>
.send-email {
  width: 100%;
  height: 100vh;
  background: linear-gradient(to bottom, #2dbdef 0, #60c6ee 50%, #8bd2f0 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  .btn-home {
    position: absolute;
    top: 24px;
    left: 24px;
  }
  .container {
    position: relative;
    z-index: 10;
    width: 780px;
    min-height: 1127px;
    border: 2px solid black;
    .header {
      display: flex;
      flex-direction: column;
      align-items: center;
      .title {
        height: 80px;
        background: linear-gradient(
          to bottom,
          #fff4cc 0.63%,
          #ffe274 24.3%,
          #ffe274 86.03%,
          #ff8f1f 96.52%
        );
        -webkit-background-clip: text; /* Safari */
        background-clip: text; /* Firefox */
        color: transparent; /* 使文字顏色透明，顯示背景 */
        font-family: GenSenRounded;
        font-weight: 900;
        font-size: 80px;
        letter-spacing: 6.4px;
      }
    }
    .content {
      position: relative;
      z-index: 1;
      width: 476px;
      height: 222px;
      border-radius: 40px;
      box-shadow: 8px 8px 4px 0px #ffffffcc inset, 16px 16px 20px 0px #00000066,
        -8px -8px 4px 0px #6493a7 inset;
      background-color: #8db8c6;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 80px;
      .content-wrapper {
        width:  calc(100% - 64px);
        height: calc(100% - 64px);
        border-radius: 20px;
        background-color: #6c99a8;
        background-image: url(../assets/bgBrick.png);
        box-shadow: 8px 8px 4px 0px #6493a8 inset,
          -8px -8px 4px 0px #ffffffcc inset;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        font-family: GenSenRounded;
        font-weight: 700;
        font-size: 64px;
        letter-spacing: 5.12px;
        color: #FFFFFF;
      }
    }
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
