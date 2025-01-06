<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

import DialogConsent from "../components/DialogConsent.vue";
import Keyboard from "../components/keyboard/Keyboard.vue";

import iconRank from "../assets/icon/rank.svg";
import iconHome from "../assets/icon/home.svg";
import iconTick from "../assets/icon/tick.svg";
import arrowBorder from "../assets/icon/arrow-border.svg";
import warning from "../assets/warning.svg";
import catLittleHead from "../assets/catLittleHead.svg";
import cloud1 from "../assets/stairsDown/material/cloud1.png";
import cloud2 from "../assets/stairsDown/material/cloud2.png";
import cloud3 from "../assets/stairsDown/material/cloud3.png";
import bgBottom from "../assets/stairsDown/material/background_bottom.png";

import {
  postUpdatePlayer,
  postCheckEmail,
  postCheckPlayerID,
} from "../api/apiApp";

const route = useRoute();
const router = useRouter();

const optionList = ["@gmail.com", "@yahoo.com.tw"];
const warnIDRepeat = [
  "喵～名字被占用啦!",
  "名字好可愛～但被搶先了！",
  "哎呀，這個名字有主了唷！",
  "取新名字，喵星人也會喜歡！",
  "抱歉啦～這名字被認領了～",
];
const btnActive = ref(false);
const closePrefixKeyboard = ref(false);
const closeSuffixKeyboard = ref(false);
const closeIdKeyboard = ref(false);
const customEmail = ref("");
const emailSuffix = ref(optionList[0]);
const idBtnReadonly = ref(true);
const id = ref("");
const isConsentFormAgree = ref(false);
const emailChecked = ref(false); // email 已經檢查過?
const isVerifying = ref(false); // email 驗證中?
const isIDRepeat = ref(false); // id 是否重複?
const isLoging = ref(false); // 登入中?
const loggedInID = ref(""); // 登入過的 ID

const apiPostUpdatePlayer = async () => {
  console.log('loggedInID' + loggedInID.value, 'id' + id.value)
  try {
    const response = await postUpdatePlayer({
      email: customEmail.value + emailSuffix.value,
      playerID: loggedInID.value  === 'new_email_add' ? id.value : loggedInID.value,
      score: route.query.score,
      site: "NO",
    });
    console.log(response.data);
  } catch (err) {
    console.error(err);
  }
};

const apiPostCheckEmail = async (email) => {
  try {
    const response = await postCheckEmail({
      email: email,
    });
    loggedInID.value = response.data;
    isVerifying.value = false;
    emailChecked.value = true;
  } catch (err) {
    console.error(err);
  }
};

const apiPostCheckPlayerID = async (playerID) => {
  try {
    const response = await postCheckPlayerID({
      playerID: playerID,
    });
    if (!response.data) {
      isIDRepeat.value = true;
    }
  } catch (err) {
    console.error(err);
  }
};

const formattedCount = computed(() => {
  return route.query.score.toString().padStart(5, "0");
});

const randomWarnMessage = computed(() => {
  const randomIndex = Math.floor(Math.random() * warnIDRepeat.length);
  return warnIDRepeat[randomIndex];
});

function emitsGetPrefixInput(e) {
  customEmail.value = e;
}

function emitsGetSuffixInput(e) {
  emailSuffix.value = e;
}

function emitsGetIdInput(e) {
  id.value = e;
}

function emitCloseModal() {
  btnActive.value = false;
}

function clickPrefixKeyboard() {
  closeSuffixKeyboard.value = !closeSuffixKeyboard.value;
  closeIdKeyboard.value = !closeIdKeyboard.value;
}

function clickSuffixKeyboard() {
  closePrefixKeyboard.value = !closePrefixKeyboard.value;
  closeIdKeyboard.value = !closeIdKeyboard.value;
}

function clickIdKeyboard() {
  isIDRepeat.value = false;
  if (!idBtnReadonly.value) {
    closeSuffixKeyboard.value = !closeSuffixKeyboard.value;
    closePrefixKeyboard.value = !closePrefixKeyboard.value;
  }
}

function clickConsentAgree() {
  isConsentFormAgree.value = !isConsentFormAgree.value;
}

function clickShowConsent() {
  btnActive.value = true;
}

function clickHome() {
  router.push("/");
}

function clickCheckEmail() {
  if (!isVerifying.value) {
    isVerifying.value = true;
    apiPostCheckEmail(customEmail.value + emailSuffix.value);
  }
}

function clickBackToEmailCheck() {
  customEmail.value = "";
  emailSuffix.value = optionList[0];
  isIDRepeat.value = false;
  emailChecked.value = false;
}

function clickCheckRank() {
  isLoging.value = true;
  if (loggedInID.value  === 'new_email_add') {
    apiPostCheckPlayerID(id.value).then(() => {
      if (isIDRepeat.value) {
        isLoging.value = false;
      } else {
        apiPostUpdatePlayer().then(() => {
          router.push({
            path: "/RankList",
            query: {
              playerID:
              loggedInID.value  === 'new_email_add' ? id.value : loggedInID.value,
              score: route.query.score,
            },
          });
        });
      }
    });
  } else {
    apiPostUpdatePlayer();
    router.push({
      path: "/RankList",
      query: {
        playerID: loggedInID.value  === 'new_email_add' ? id.value : loggedInID.value,
        score: route.query.score,
      },
    });
  }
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
        <li v-if="!emailChecked">
          <div class="input-key">Email(僅能綁定一組玩家名稱)</div>
          <div class="keyboard-wrapper">
            <div @click="clickPrefixKeyboard">
              <Keyboard
                :inputStyle="{
                  width: '390px',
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
                  width: '390px',
                  height: '96px',
                  border: 'none',
                  borderRadius: '0 48px 48px 0',
                  marginLeft: '-3px',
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
          </div>
        </li>
        <li v-if="emailChecked">
          <div class="input-key">玩家名稱</div>
          <div
            class="keyboard-wrapper"
            @click="clickIdKeyboard"
            :style="{
              opacity: false ? '0.2' : '1',
              border: isIDRepeat ? '8px solid red' : '2px solid black',
            }"
          >
            <Keyboard
              :inputStyle="{
                width: '780px',
                height: isIDRepeat ? '80px' : '96px',
                border: 'none',
                borderRadius: '48px',
              }"
              :keyboardMarginTop="'114px'"
              :placeholder="'請輸入遊戲ID'"
              :defaultLan="'zh'"
              :noLan="[]"
              :closeKeyboard="closeIdKeyboard"
              :readonly="false"
              :textLimit="isIDRepeat ? 0 : 10"
              @value="emitsGetIdInput"
              v-if="loggedInID  === 'new_email_add'"
            />
            <div class="logged-in-id" v-else>
              <div>
                {{ loggedInID }}
              </div>
              <div>{{ loggedInID.length + "/" + "10" }}</div>
            </div>
            <img class="img-warning" :src="warning" alt="" v-if="isIDRepeat" />
          </div>
          <div class="note" v-if="isIDRepeat">
            <img :src="catLittleHead" alt="" />
            {{ randomWarnMessage }}
          </div>
        </li>
      </ul>
      <div class="consent-form" v-if="emailChecked && loggedInID  === 'new_email_add'">
        <button class="consent-text" type="button" @click="clickConsentAgree">
          <div
            class="radio"
            :style="{
              backgroundColor: isConsentFormAgree ? '#67D5D9' : '#FFFFFF',
            }"
          >
            <img :src="iconTick" alt="" v-if="isConsentFormAgree" />
          </div>
          我同意
        </button>
        <button class="consent-btn" type="button" @click="clickShowConsent">
          個人資料提供同意書
        </button>
      </div>
      <div class="flex btn-wrapper">
        <button
          class="main-btn success-btn"
          :style="{
            opacity:
              customEmail.length > 0 && emailSuffix.includes('@') ? '1' : '0.5',
          }"
          :disabled="!customEmail.length > 0 && emailSuffix.includes('@')"
          type="button"
          @click="clickCheckEmail"
          v-if="!emailChecked"
        >
          <div v-if="!isVerifying">下一步</div>
          <div class="flex" v-else>
            驗證中
            <div class="dot">
              <div>.</div>
              <div>.</div>
              <div>.</div>
            </div>
          </div>
        </button>
        <button
          class="circle-btn success-btn"
          v-if="emailChecked"
          @click="clickBackToEmailCheck"
        >
          <img :src="arrowBorder" alt="" />
        </button>
        <button
          class="main-btn success-btn"
          :style="{
            opacity:
              (isConsentFormAgree && id.length) || loggedInID !== 'new_email_add'
                ? '1'
                : '0.5',
          }"
          :disabled="
            !((isConsentFormAgree && id.length) || loggedInID !== 'new_email_add')
          "
          type="button"
          @click="clickCheckRank"
          v-if="emailChecked"
        >
          <img :src="iconRank" alt="" v-if="!isLoging" />
          <div>{{ isLoging ? "登入中" : "登入排行" }}</div>
          <div class="dot" v-if="isLoging">
            <div>.</div>
            <div>.</div>
            <div>.</div>
          </div>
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
    min-height: 808px;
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
        -webkit-background-clip: text; /* 將背景應用於文字 */
        background-clip: text; /* 適用於 Firefox */
        color: transparent; /* 文字顏色設為透明，顯示背景 */
        font-family: GenSenRounded;
        font-weight: 900;
        font-size: 80px;
        letter-spacing: 6.4px;

        /* 添加黑色外框 */
        -webkit-text-stroke: 1px black; /* 外框顏色及寬度 */
        text-stroke: 1px black; /* Firefox 可能需要額外支持 */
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
      .input-key {
        font-family: GenSenRounded;
        font-weight: 700;
        font-size: 36px;
        letter-spacing: 3.6px;
        color: #ffffff;
        margin-top: 48px;
        margin-left: 40px;
        text-shadow: 4px 4px 12px #00000040;
      }
      .keyboard-wrapper {
        display: flex;
        justify-content: start;
        margin-top: 32px;
        border: 2px solid black;
        border-radius: 48px;
        background-color: #ffffff;
        box-sizing: border-box;
        .confirm-wrapper {
          position: absolute;
          right: 2px;
          width: 124px;
          height: 96px;
          border-left: 2px solid #16414f;
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: #00d9d8;
          border-radius: 0 48px 48px 0;
          font-family: GenSenRounded;
          font-weight: 500;
          font-size: 36px;
          letter-spacing: 3.6px;
          color: #ffffff;
        }
        .logged-in-id {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 96px;
          font-family: GenSenRounded;
          font-weight: 500;
          font-size: 36px;
          letter-spacing: 3.6px;
          color: #9eb4c8;
          padding-left: 32px;
          padding-right: 32px;
        }
        .img-warning {
          margin-right: 32px;
        }
      }
      .note {
        margin-left: 48px;
        margin-top: 8px;
        display: flex;
        font-family: GenSenRounded;
        font-weight: 500;
        font-size: 32px;
        letter-spacing: 3.2px;
        color: #ffffff;
        img {
          margin-right: 12px;
          animation: shake 0.3s forwards;
        }

        @keyframes shake {
          0%,
          40%,
          80% {
            transform: rotate(-10deg);
          }
          20%,
          60% {
            transform: rotate(10deg);
          }
          100% {
            transform: rotate(0);
          }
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
        color: #ffffff;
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
        color: #ffff00;
        text-decoration: underline;
        padding: 0;
      }
    }
    .btn-wrapper {
      justify-content: center;
      margin-top: 80px;
      .circle-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 50%;
        width: 112px;
        height: 112px;
        margin-right: 24px;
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
        color: #ffffff;

        img {
          margin-right: 20px;
        }
        .dot {
          display: flex;
          div {
            animation: loadingDot 1.5s infinite;
          }
          @for $i from 1 through 3 {
            div:nth-child(#{$i}) {
              animation-delay: (0.1s * ($i - 1));
            }
          }
          @keyframes loadingDot {
            0%,
            50%,
            100% {
              transform: translateY(0);
            }
            25% {
              transform: translateY(-20px); // 往上移動的高度
            }
          }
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
  .flex {
    display: flex;
  }
}
</style>
