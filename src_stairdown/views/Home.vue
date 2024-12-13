<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

import brickWall from "../assets/brickWall.png"
import spikeTop from "../assets/stairsDown/material/spike_top.png"
import gameTitle from "../assets/gameTitle.png"
import cloud1 from "../assets/stairsDown/material/cloud1.png"
import cloud2 from "../assets/stairsDown/material/cloud2.png"
import cloud3 from "../assets/stairsDown/material/cloud3.png"
import iconStart from "../assets/icon/start.svg"
import iconCaption from "../assets/icon/caption.svg"
import iconLeave from "../assets/icon/leave.svg"
import bgBottom from "../assets/stairsDown/material/background_bottom.png"

const router = useRouter()

const maskZIndex = ref(-1)

const clickStart = () => {
    maskZIndex.value = 999
    setTimeout(() => {
        router.push('/Loading')
    }, 500);
}

</script>
<template>
    <div class="home">
        <div class="mask" :style="{ zIndex: maskZIndex, opacity: maskZIndex !== -1 ? 1:0 }"></div>
        <div class="header">
            <div class="brick-wall"></div>
            <img class="spike_top" :src="spikeTop" alt="">
        </div>
        <div class="content">
            <img class="game-title" :src="gameTitle" alt="">
            <button class="success-btn" type="button" @click="clickStart()">
                <img :src="iconStart" alt="">
                <div>開始</div>
            </button>
            <button class="success-btn" type="button">
                <img :src="iconCaption" alt="">
                <div>遊戲說明</div>
            </button>
            <button class="warn-btn" type="button">
                <img :src="iconLeave" alt="">
                <div>離開</div>
            </button>
        </div>
        <img class="cloud1" :src="cloud1" alt="">
        <img class="cloud2" :src="cloud2" alt="">
        <img class="cloud3" :src="cloud3" alt="">
        <img class="bottom-bg" :src="bgBottom" alt="">
    </div>
</template>
<style lang="scss" scoped>
.home {
    width: 100%;
    height: 100vh;
    background: linear-gradient(to bottom, #2DBDEF 0, #60C6EE 50%, #8BD2F0 100%);
    .mask {
        position: absolute;
        width: 100%;
        height: 100vh;
        background-color: black;
        opacity: 0;
        transition: opacity 0.5s;
    }
    .header {
        height: 280px;
        .brick-wall {
            width: 100%;
            height: 180px;
            background-image: url(../assets/bgBrick.png);
            background-color: #8EB9C7;
        }
        .spike_top {
            margin-top: -10px;
        }
        img {
            width: 100%;
        }
    }
    .content {
        position: relative;
        z-index: 1;
        height: calc(100vh - 560px);
        padding-bottom: 280px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        .game-title {
            margin-bottom: 90px;
        }
        button {
            width: 500px;
            height: 112px;
            border-radius: 91px;
            display: flex;
            justify-content: center;
            align-items: center;

            font-family: GenSenRounded;
            font-weight: 700;
            font-size: 64px;
            letter-spacing: 19.2px;
            color: #FFFFFF;
            margin-bottom: 56px;

            img {
                margin-right: 20px;
            }
        }
        .success-btn {
            background: linear-gradient(180deg, #02EAE4 0%, #00EBE5 25.5%, #00D9D8 25.51%, #01D9D8 64.5%, #00C9C1 64.51%, #00C9C1 92.5%);
            border: 2px solid #048298;
            box-shadow: 6px 12px 12px 0px #00000040;
            box-shadow: 0px 12px 0px 0px #048298, 0px -2px 0px 0px #FFFFFF inset;
            &:active {
                background: #02EAE4;
            }
        }
        .warn-btn {
            background: linear-gradient(180deg, #FE5F85 0%, #FA6082 25.5%, #FF4867 25.51%, #FF4867 64.5%, #F62F59 64.51%, #F73058 92.5%);
            border: 2px solid #C8022B;
            box-shadow: 6px 12px 12px 0px #00000040;
            box-shadow: 0px 12px 0px 0px #C8022B, 0px -2px 0px 0px #FFFFFF inset;
            &:active {
                background: #FE5F85;
            }
        }
    }
    .cloud1, .cloud2, .cloud3 {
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