<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import Dialog from '../components/Dialog.vue'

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

const isIllustrateOpen = ref(false)

const clickStart = () => {
    maskZIndex.value = 999
    setTimeout(() => {
        router.push('/Loading')
    }, 500);
}

const clickIllustrate = () => {
    isIllustrateOpen.value = true
}

const clickCloseDialog = () => {
    isIllustrateOpen.value = false
}

</script>
<template>
    <div class="home">
        <Dialog class="dialog" :title="'遊戲說明'" :style="{ left: isIllustrateOpen?'calc(50% - 400px)':'-830px'}">
            <div class="bookmark">
                <button type="button" @click="clickCloseDialog">返回</button>
            </div>
            <ul class="wrapper">
                <li class="wrapper-item">1.點擊螢幕左右側控制人物移動</li>
                <li class="wrapper-item">2.躲避尖刺</li>
                <li class="wrapper-item">3.不要往下墜</li>
                <li class="wrapper-item">4.下越多層活越久得分越高</li>
            </ul>
            <button class="btn success-btn" type="button" @click="clickStart">
                <img :src="iconStart" alt="">
                <div>開始</div>
            </button>
        </Dialog>
        <div class="mask" :style="{ zIndex: maskZIndex, opacity: maskZIndex !== -1 ? 1:0 }"></div>
        <div class="header">
            <div class="brick-wall"></div>
            <img class="spike_top" :src="spikeTop" alt="">
        </div>
        <div class="content">
            <img class="game-title" :src="gameTitle" alt="">
            <button class="btn success-btn" type="button" @click="clickStart">
                <img :src="iconStart" alt="">
                <div>開始</div>
            </button>
            <button class="btn success-btn" type="button" @click="clickIllustrate">
                <img :src="iconCaption" alt="">
                <div>遊戲說明</div>
            </button>
            <button class="btn warn-btn" type="button">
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
    .dialog {
        position: absolute;
        z-index: 999;
        top: calc(50% - 605px);
        left: calc(50% - 354px);
        transition: left 0.3s;
        .bookmark {
            position: absolute;
            margin-left: -710px;
            margin-bottom: -720px;
            width: 147.5px;
            height: 104px;
            background-color: #FF4867;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 0 72px 72px 0;
            box-shadow: 7px 3px 8px #00000040;
            &::before {
                content: "";
                position: absolute;
                top: -20px;
                left: 0;
                width: 29px;
                height: 21px;
                background-color: #C8022B;
                clip-path: polygon(100% 0, 100% 100%, 0 100%);
            }
            button {
                font-family: GenSenRounded;
                font-weight: 700;
                font-size: 40px;
                letter-spacing: 12px;
                color: #FFFFFF;
            }
        }
        .wrapper {
            margin-top: 60px;
            height: 540px;
            width: calc(100% - 92px);
            .wrapper-item {
                font-family: GenSenRounded;
                font-weight: 700;
                font-size: 36px;
                letter-spacing: 3.6px;
                color: #FFFFFF;
                &:not(:last-of-type) {
                    margin-bottom: 42px;
                }
            }
        }
    }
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
            min-width: 1080px;
            height: 180px;
            background-image: url(../assets/bgBrick.png);
            background-color: #8EB9C7;
        }
        .spike_top {
            margin-top: -10px;
            width: 1080px;
            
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
        .btn {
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