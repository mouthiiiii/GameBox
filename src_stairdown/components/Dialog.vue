<script setup>
const props = defineProps({
  title: String,
  btnBack: Boolean,
  btnSuccess: Array,
  btnWarn: Array,
  customStyle: Object
});
</script>
<template>
  <div class="dialog">
    <div class="header">
      <div class="header-wrapper">
        <div class="title">{{ title }}</div>
      </div>
    </div>
    <div class="content" :style="customStyle">
      <div class="content-wrapper">
        <slot />
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.dialog {
    width: 800px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .header {
      position: relative;
      z-index: 2;
      width: 476px;
      height: 222px;
      border-radius: 40px;
      box-shadow: 8px 8px 4px 0px #ffffffcc inset, 16px 16px 20px 0px #00000066,
        -8px -8px 4px 0px #6493a7 inset;
      background-color: #8db8c6;
      display: flex;
      justify-content: center;
      align-items: center;
      .header-wrapper {
        width: 412px;
        height: 158px;
        border-radius: 20px;
        background-color: #8db8c6;
        box-shadow: 8px 8px 4px 0px #6493a8 inset, -8px -8px 4px 0px #ffffffcc inset;
        display: flex;
        justify-content: center;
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
           /* 添加黑色外框 */
          -webkit-text-stroke: 1px black; /* 外框顏色及寬度 */
          text-stroke: 1px black; /* Firefox 可能需要額外支持 */
        }
      }
    }
    .content {
      position: relative;
      z-index: 1;
      margin-top: -111px;
      width: 800px;
      height: 988px;
      border-radius: 40px;
      box-shadow: 8px 8px 4px 0px #ffffffcc inset, 16px 16px 20px 0px #00000066,
        -8px -8px 4px 0px #6493a7 inset;
      background-color: #8db8c6;
      display: flex;
      justify-content: center;
      align-items: center;
      .content-wrapper {
        width: 736px;
        // height: 924px;
        height: calc(100% - 64px);
        border-radius: 20px;
        background-color: #6C99A8;
        background-image: url(../assets/bgBrick.png);
        box-shadow: 8px 8px 4px 0px #6493a8 inset, -8px -8px 4px 0px #ffffffcc inset;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }
    }
}
</style>
