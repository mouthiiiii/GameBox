<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import LoadingStairDown from '../components/LoadingStairDown.vue';
import LoadingText from '../components/LoadingText.vue';

const router = useRouter()

let goToGame

const tipList = [
    '請勿拍打螢幕及搖晃機台',
    '輕按畫面左右兩側操控角色移動',
    '踩越多階梯可以獲得更高得分'
]
const tips = tipList[Math.floor(Math.random() * 3)].split('')
const componentOpacity = ref(0)
const tipsDOM = ref('')

onMounted(() => {
    for(let i=0;i<tips.length;i++) {
        setTimeout(() => {
            tipsDOM.value += tips[i]
            console.log(tips)
        }, i*100);
    }
    setTimeout(() => {
        componentOpacity.value = 1
    }, 0);
    goToGame = setTimeout(() => {
        router.push('/StairsDown')
    }, 5000);
})
onUnmounted(() => {
    clearTimeout(goToGame)
})
</script>
<template>
    <div class="loading">
        <LoadingStairDown class="loading-stair-down" :style="{ opacity: componentOpacity }" />
        <div class="tips"><span class="title">貼心提醒：</span>{{ tipsDOM }}</div>
        <LoadingText class="loading-text" :style="{ opacity: componentOpacity }" />
    </div>
</template>
<style lang="scss" scoped>
.loading {
    width: 100%;
    height: 100%;
    min-height: 100vh;
    background-color: #000000;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .loading-stair-down {
        transition: opacity 0.5s; 
    }
    .tips {
        font-family: GenSenRounded;
        font-weight: 700;
        font-size: 32px;
        letter-spacing: 9.6px;
        color: #FFFFFF;
        margin-top: 80px;
        .title {
            color: #FFE274 !important;
        }
        &::after {
            content: '';
            border-right: 4px solid #01EBE5;
            animation: flashing 0.5s infinite;
        }
        @keyframes flashing {
            0%, 100% {
                opacity: 0;
            } 30%, 60% {
                opacity: 1;
            }
        }
    }
    .loading-text {
        position: fixed;
        bottom: 68px;
        right: 50px;
        transition: opacity 0.5s; 
    }
}

</style>