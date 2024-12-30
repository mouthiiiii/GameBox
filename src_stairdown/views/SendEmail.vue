<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

import DialogConsent from "../components/DialogConsent.vue";
import Keyboard from "../components/keyboard/Keyboard.vue";

import iconRank from "../assets/icon/rank.svg";
import iconHome from "../assets/icon/home.svg";
import iconTick from "../assets/icon/tick.svg";
import cloud1 from "../assets/stairsDown/material/cloud1.png";
import cloud2 from "../assets/stairsDown/material/cloud2.png";
import cloud3 from "../assets/stairsDown/material/cloud3.png";
import bgBottom from "../assets/stairsDown/material/background_bottom.png";

const route = useRoute();
const router = useRouter();

const optionList = ["@gmail.com", "@yahoo.com.tw"];
const btnActive = ref(false)
const closePrefixKeyboard = ref(false);
const closeSuffixKeyboard = ref(false);
const closeIdKeyboard = ref(false)
const customEmail = ref('');
const emailSuffix = ref(optionList[0]);
const idBtnReadonly = ref(true)
const id = ref('');
const isConsentFormAgree = ref(false)

const formattedCount = computed(() => {
  return route.query.score.toString().padStart(5, "0");
});

function mockAPICheckEmail (email, suffix) {
  idBtnReadonly.value = !(email === 'mouth' && suffix === '@gmail.com')
}

function emitsGetPrefixInput(e) {
  customEmail.value = e
}

function emitsGetSuffixInput(e) {
  emailSuffix.value = e
}

function emitsGetIdInput(e) {
  id.value = e
}

function emitCloseModal() {
  btnActive.value = false;
}

function clickPrefixKeyboard() {
  closeSuffixKeyboard.value = !closeSuffixKeyboard.value
  closeIdKeyboard.value = !closeIdKeyboard.value
}

function clickSuffixKeyboard() {
  closePrefixKeyboard.value = !closePrefixKeyboard.value
  closeIdKeyboard.value = !closeIdKeyboard.value
}

function clickIdKeyboard() {
  if(!idBtnReadonly.value) {
    closeSuffixKeyboard.value = !closeSuffixKeyboard.value
    closePrefixKeyboard.value = !closePrefixKeyboard.value
  }
}

function clickCheckEmail() {
  mockAPICheckEmail(customEmail.value, emailSuffix.value)
}

function clickConsentAgree() {
  isConsentFormAgree.value = !isConsentFormAgree.value
}

function clickShowConsent() {
  btnActive.value = true
}

function clickHome() {
  router.push("/");
}

function clickCheckRank () {
  router.push("/RankList")
}

// watch(closePrefixKeyboard, (newValue) => {
//   console.log('keyboard close', newValue)
// })
// watch(closeSuffixKeyboard, (newValue) => {
//   console.log('keyboard closeSuffixKeyboard', newValue)
// })
// watch(closeIdKeyboard, (newValue) => {
//   console.log('keyboard closeIdKeyboard', newValue)
// })
</script>
<template>
  <div class="dialog-wrapper" v-if="btnActive">
    <DialogConsent
      :header="'個人資料提供同意書'"
      :toggleButton="isConsentFormAgree"
      @closeModal="emitCloseModal"
      @agreeButton="clickConsentAgree"
    />
  </div>
  <div class="send-email">
    <button class="btn-home" type="button" @click="clickHome">
      <img :src="iconHome" alt="" />
    </button>
    <div class="container">
      <div class="header">
        <div class="title">登入排行榜</div>
        <div class="content">
          <div class="content-wrapper">分數 {{ formattedCount }}</div>
        </div>
      </div>
      <ul class="email-wrapper">
        <li>
          <div class="input-key">Email(僅能綁定一組玩家名稱)</div>
          <div class="keyboard-wrapper">
            <div @click="clickPrefixKeyboard">
              <Keyboard
                :inputStyle="{
                  width: '328px',
                  height: '96px',
                  border: 'none',
                  borderRadius: '48px 0 0 48px',
                  fontSize: '36px',
                }"
                :keyboardMarginTop="'14px'"
                :placeholder="'請輸入e-mail'"
                :defaultLan="'en'"
                :noLan="['zh']"
                :closeKeyboard="closePrefixKeyboard"
                @value="emitsGetPrefixInput"
              />
            </div>
            <div @click="clickSuffixKeyboard">
              <Keyboard
                :inputStyle="{
                  width: '328px',
                  height: '96px',
                  border: 'none',
                  borderRadius: '0 0 0 0',
                  marginLeft: '-1px'
                }"
                :keyboardMarginTop="'14px'"
                :defaultLan="'en'"
                :noLan="['zh']"
                :defaultValue="optionList[0]"
                :defaultResultList="optionList"
                :closeKeyboard="closeSuffixKeyboard"
                @value="emitsGetSuffixInput"
              />
            </div>
            <button class="confirm-wrapper" type="button" @click="clickCheckEmail">送出</button>
          </div>
        </li>
        <li>
          <div class="input-key">玩家名稱</div>
          <div class="keyboard-wrapper" @click="clickIdKeyboard" :style="{ opacity: idBtnReadonly?'0.2':'1'}">
              <Keyboard
                :inputStyle="{
                  width: '780px',
                  height: '96px',
                  border: 'none',
                  borderRadius: '48px',
                }"
                :keyboardMarginTop="'90px'"
                :placeholder="'請輸入遊戲ID'"
                :defaultLan="'zh'"
                :noLan="[]"
                :closeKeyboard="closeIdKeyboard"
                :readonly="idBtnReadonly"
                :textLimit="10"
                @value="emitsGetIdInput"
              />
            </div>
        </li>
      </ul>
      <div class="consent-form">
        <button class="consent-text" type="button" @click="clickConsentAgree">
          <div class="radio" :style="{ backgroundColor: isConsentFormAgree?'#67D5D9':'#FFFFFF'}">
            <img :src="iconTick" alt="" v-if="isConsentFormAgree">
          </div>
          我同意
        </button>
        <button class="consent-btn" type="button" @click="clickShowConsent">個人資料提供同意書</button>
      </div>
      <button class="main-btn success-btn" :style="{
        opacity: customEmail.length && isConsentFormAgree && id?'1':'0.5'
      }" :disabled="!customEmail.length && isConsentFormAgree && id" type="button" @click="clickCheckRank">
        <img :src="iconRank" alt="">
        <div>查看排名</div>
      </button>
    </div>
    <img class="cloud1" :src="cloud1" alt="" />
    <img class="cloud2" :src="cloud2" alt="" />
    <img class="cloud3" :src="cloud3" alt="" />
    <img class="bottom-bg" :src="bgBottom" alt="" />
  </div>
</template>
<style lang="scss" scoped>
.dialog-wrapper {
  position: absolute;
  z-index: 9999;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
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
      .content {
        position: relative;
        z-index: 1;
        width: 476px;
        height: 222px;
        border-radius: 40px;
        box-shadow: 8px 8px 4px 0px #ffffffcc inset,
          16px 16px 20px 0px #00000066, -8px -8px 4px 0px #6493a7 inset;
        background-color: #8db8c6;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 80px;
        .content-wrapper {
          width: calc(100% - 64px);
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
          color: #ffffff;
        }
      }
    }
    .email-wrapper {
      width: 100%;
      min-height: 357px;
      .input-key {
        font-family: GenSenRounded;
        font-weight: 700;
        font-size: 36px;
        letter-spacing: 3.6px;
        color: #ffffff;
        margin-top: 48px;
      }
      .keyboard-wrapper {
        display: flex;
        justify-content: start;
        margin-top: 32px;
        border: 2px solid black;
        border-radius: 48px;
        background-color: #FFFFFF;
        .confirm-wrapper {
          position: absolute;
          right: 2px;
          width: 124px;
          height: 96px;
          border-left: 2px solid #16414F;
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: #00D9D8;
          border-radius: 0 48px 48px 0;
            font-family: GenSenRounded;
            font-weight: 500;
            font-size: 36px;
            letter-spacing: 3.6px;
            color: #FFFFFF;
        }
      }
    }
    .consent-form {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 80px;
      .consent-text {
        display: flex;
        align-items: center;
        font-family: GenSenRounded;
        font-weight: 500;
        font-size: 36px;
        color: #FFFFFF;
        .radio {
          width: 22px;
          height: 22px;
          display: flex;
          justify-content: center;
          align-items: center;
          border: 2.5px solid #333333;
          // background-color: #FFFFFF;
          box-sizing: border-box;
          margin-right: 12px;
        }
      }
      .consent-btn {
        font-family: GenSenRounded;
        font-weight: 500;
        font-size: 36px;
        color: #FFFF00;
        text-decoration: underline;
        padding: 0;
      }
    }
    .main-btn {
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
      margin-right: auto;
      margin-left: auto;
      margin-top: 80px;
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
