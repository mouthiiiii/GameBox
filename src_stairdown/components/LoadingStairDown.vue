<script setup>
import loadingStep from "../assets/loading/loading_step.svg";
</script>
<template>
  <div class="loading-wrapper">
    <div class="ball"></div>
    <div class="animation-stair">
      <img :src="loadingStep" alt="" />
      <img :src="loadingStep" alt="" />
      <img :src="loadingStep" alt="" />
    </div>
  </div>
</template>
<style lang="scss" scoped>
.loading-wrapper {
  .ball {
    position: absolute;
    z-index: 99;
    margin-left: 145px;
    margin-top: 95px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: #ffffff;
    animation: jump 2s infinite;
  }
  @keyframes jump {
    0% {
      transform: translate(0, 0);
    }
    25% {
      transform: translate(0, -50px);
    }
    50% {
      transform: translate(0, 0);
    }
  }
  .animation-stair {
    --animation-time: 2s;
    width: 330px;
    height: 130px;
    position: relative;
    // border: 2px solid white;
    padding-top: 145px;
    // overflow: hidden;
    img {
      animation: moveTopRight var(--animation-time) infinite;
      &:nth-of-type(1) {
        animation: moveTopRight var(--animation-time) infinite,
          flashingShow var(--animation-time) infinite;
      }
      &:nth-of-type(3) {
        animation: moveTopRight var(--animation-time) infinite,
          flashingFade var(--animation-time) infinite;
      }
    }
    @keyframes moveTopRight {
      0% {
        transform: translate(0, 0);
      }
      50% {
        transform: translate(72px, -72px);
      }
      51% {
        transform: translate(0, 0);
      }
    }
    @keyframes flashingFade {
      0% {
        opacity: 1;
      }
      50% {
        opacity: 0;
      }
      51% {
        opacity: 1;
      }
    }
    @keyframes flashingShow {
      0% {
        opacity: 1;
      }
      50% {
        opacity: 1;
      }
      51% {
        opacity: 0;
      }
      100% {
        opacity: 1;
      }
    }
    @for $i from 1 through 4 {
      img:nth-child(#{$i}) {
        position: absolute;
        margin-left: (72px * ($i - 1));
        margin-top: (-72px * ($i - 1));
      }
    }
  }
}
</style>
