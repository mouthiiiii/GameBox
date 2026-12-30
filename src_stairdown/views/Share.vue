<script setup>
import { useRouter } from "vue-router"

import logohead from "../assets/logo/logo_head.png"
import logotextCat from "../assets/logo/logotext_cat.png"
import logotextStairsdown from "../assets/logo/logotext_stairsdown.png"
import mediaPage from "../assets/media/social-page.svg"
import mediaPhoto from "../assets/media/social-photo.svg"
import iconHome from "../assets/icon/home.svg"
import cloud1 from "../assets/stairsDown/material/cloud1.png";
import cloud2 from "../assets/stairsDown/material/cloud2.png";
import cloud3 from "../assets/stairsDown/material/cloud3.png";
import bgBottom from "../assets/stairsDown/material/background_bottom.png";

const router = useRouter()

function clickGoHome() {
    router.push('/')
}


</script>
<template>
  <div class="share">
    <div class="container">
        <div class="title">分享拿好禮</div>
        <div class="logo">
            <div class="logo-first">
                <img :src="logotextCat" alt="">
                <img :src="logohead" alt="">
            </div>
            <div class="logo-second">
                <img :src="logotextStairsdown" alt="">
            </div>
        </div>
        <div class="media">
            <div class="info">歡迎轉發社群分享，也別忘了打卡標記</div>
            <div class="link"><img :src="mediaPage" alt="">活動粉絲專頁</div>
            <div class="link"><img :src="mediaPhoto" alt="">demo_event_photo</div>
        </div>
        <div class="footer">
            <button class="success-btn" type="button" @click="clickGoHome">
                <img :src="iconHome" alt="">
                <div>回首頁</div>
            </button>
        </div>
    </div>
    <img class="cloud1" :src="cloud1" alt="" />
    <img class="cloud2" :src="cloud2" alt="" />
    <img class="cloud3" :src="cloud3" alt="" />
    <img class="bottom-bg" :src="bgBottom" alt="" />
  </div>
</template>
<style lang="scss" scoped>
.share {
  width: 100%;
  height: 100vh;
  background: linear-gradient(to bottom, #2dbdef 0, #60c6ee 50%, #8bd2f0 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  .container {
    width: 680px;
    min-height: 914px;
    position: relative;
    z-index: 2;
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
      text-align: center;
    }
    .logo {
        padding-left: 40px;
        padding-right: 40px;
        margin-top: 80px;
        .logo-first {
            display: flex;
            justify-content: center;
            img {
                height: 150px;
            }
        }
        .logo-second {
            display: flex;
            justify-content: end;
            margin-top: 10px;
            img {
                height: 150px;
            }
        }
    }
    .media {
        margin-top: 36px;
        display: flex;
        flex-direction: column;
        align-items: center;
        .info {
            display: flex;
            justify-content: center;
            font-family: Noto Sans TC;
            font-weight: 500;
            font-size: 36px;
            color: #FFFFFF;
        }
        .link {
            width: 510px;
            margin-top: 48px;
            display: flex;
            font-family: Noto Sans TC;
            font-weight: 700;
            font-size: 39.7px;
            letter-spacing: 7.94px;
            color: #FFFFFF;
            img {
                margin-right: 18px;
            }
        }
    }
    .footer {
        display: flex;
        justify-content: center;
        margin-top: 80px;
        button {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 416px;
            height: 112px;
            border-radius: 91px;
            font-family: GenSenRounded;
            font-weight: 700;
            font-size: 64px;
            letter-spacing: 19.2px;
            color: #FFFFFF;
            img {
                margin-right: 20px;
            }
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
