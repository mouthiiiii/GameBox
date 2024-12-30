<script setup>
import { onMounted, ref, watch, toRef } from "vue";

import { pinyinResultData } from "./dictionary.js";

import SVGDelete from "./SVGDelete.vue";
import close from "./assets/close.png";
import capFill from "./assets/cap-fill.svg";
import capEmpty from "./assets/cap-empty.svg";
import searchIcon from "./assets/searchIcon.svg";

const props = defineProps({
  placeholder: String,
  sideTool: Boolean,
  inputStyle: Object,
  defaultValue: String,
  defaultLan: String,
  closeKeyboard: Boolean,
  defaultResultList: Array,
  keyboardMarginTop: String,
  noLan: Array,
  readonly: Boolean,
  textLimit: Number,
});

const emits = defineEmits(["enter", "value", "closeKeyboard"]);

const zhuyinMap = {
  initials: [
    "ㄅ",
    "ㄆ",
    "ㄇ",
    "ㄈ",
    "ㄉ",
    "ㄊ",
    "ㄋ",
    "ㄌ",
    "ㄍ",
    "ㄎ",
    "ㄏ",
    "ㄐ",
    "ㄑ",
    "ㄒ",
    "ㄓ",
    "ㄔ",
    "ㄕ",
    "ㄖ",
    "ㄗ",
    "ㄘ",
    "ㄙ",
  ],
  middles: ["一", "ㄨ", "ㄩ"],
  finals: [
    "ㄚ",
    "ㄛ",
    "ㄜ",
    "ㄝ",
    "ㄞ",
    "ㄟ",
    "ㄠ",
    "ㄡ",
    "ㄢ",
    "ㄣ",
    "ㄤ",
    "ㄥ",
    "ㄦ",
  ],
  tones: ["space", "ˊ", "ˇ", "ˋ", "˙"], // 一聲, 二聲, 三聲, 四聲, 輕聲
};

const zhKeyboard = {
  list1: ["ㄅ", "ㄉ", "ˇ", "ˋ", "ㄓ", "ˊ", "˙", "ㄚ", "ㄞ", "ㄢ", "ㄦ"],
  list2: ["ㄆ", "ㄊ", "ㄍ", "ㄐ", "ㄔ", "ㄗ", "一", "ㄛ", "ㄟ", "ㄣ"],
  list3: ["ㄇ", "ㄋ", "ㄎ", "ㄑ", "ㄕ", "ㄘ", "ㄨ", "ㄜ", "ㄠ", "ㄤ"],
  list4: ["ㄈ", "ㄌ", "ㄏ", "ㄒ", "ㄖ", "ㄙ", "ㄩ", "ㄝ", "ㄡ", "ㄥ"],
};

const enKeyboard = {
  list1: [],
  list2: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  list3: ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  list4: ["z", "x", "c", "v", "b", "n", "m"],
};

const symbolKeyboard = {
  list1: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "@"],
  list2: ["[", "]", "{", "}", "#", "%", "^", "*", "+", "="],
  list3: ["_", "-", "''", "~", "<", ">", "$", "&", "/", "."],
  list4: ["(", ")", ",", "?", "!", "'", ":", `"`, "`", ";"],
};

const isTyping = ref(false);

const outputFinish = ref("");
const outputUnfinish = ref("");

const activeLanguage = ref("zh");
const textCase = ref("lower");

const buttonWidth = ref("64px"); // 按鈕寬度
const buttonHeight = ref("72px"); // 按鈕高度

const result = ref([]);
const showResult = ref([]);
const activeStartIndex = ref(0);

const pressTimer = ref(null);
const keepDelete = ref(null);

const pinyinRule = (input, zh) => {
  let initials = "",
    middles = "",
    finals = "",
    tones = "";

  // 遍歷 zh 字符串來判斷每個字符屬於哪一類
  for (let i = 0; i < zh.length; i++) {
    const char = zh[i];

    switch (true) {
      case zhuyinMap.initials.includes(char):
        initials = char;
        break;
      case zhuyinMap.middles.includes(char):
        middles = char;
        break;
      case zhuyinMap.finals.includes(char):
        finals = char;
        break;
      case zhuyinMap.tones.includes(char):
        tones = char;
        break;
      default:
        console.log(`未知字符: ${char}`);
    }
  }

  // 根據輸入來修改音調
  switch (true) {
    case zhuyinMap.initials.includes(input):
      initials = input;
      break;
    case zhuyinMap.middles.includes(input):
      middles = input;
      break;
    case zhuyinMap.finals.includes(input):
      finals = input;
      break;
    case zhuyinMap.tones.includes(input):
      tones = input === "space" ? "-" : input;
      break;
    default:
      console.log(`未知輸入: ${input}`);
  }

  // 最終返回組合結果
  return initials + middles + finals + tones;
};

function clickInput() {
  if(!props.readonly) {
    isTyping.value = true;
  }
}

function clickCloseKeyboard() {
  isTyping.value = false;
}

function clickChangePage(e) {
  if (e) {
    activeStartIndex.value += 10;
    showResult.value = result.value.slice(
      activeStartIndex.value,
      activeStartIndex.value + 10
    );
  } else {
    if (activeStartIndex.value <= 11) {
      activeStartIndex.value = 0;
      showResult.value = result.value.slice(activeStartIndex.value, 11);
    } else {
      activeStartIndex.value -= 10;
      showResult.value = result.value.slice(
        activeStartIndex.value,
        activeStartIndex.value + 10
      );
    }
  }
}

function clickKeyboard(e) {
  if(props.textLimit && outputFinish.value.length >= 10) return
  if (activeLanguage.value === "zh") {
    outputUnfinish.value = pinyinRule(e, outputUnfinish.value);
    result.value = pinyinResultData(outputUnfinish.value);
    showResult.value = result.value.slice(
      activeStartIndex.value,
      activeStartIndex.value + 11
    );
  } else {
    if (textCase.value === "upper") {
      outputFinish.value += e === "space" ? " " : e.toUpperCase();
    } else {
      outputFinish.value += e === "space" ? " " : e;
    }
  }
}

function clickSelectPinyin(e) {
  outputFinish.value += e;
  outputUnfinish.value = "";
  result.value = [];
}

function clickSelectDefault(e) {
  outputFinish.value = e
  outputUnfinish.value = "";
  result.value = [];
}

function clickChangeCase() {
  if (textCase.value === "lower") {
    textCase.value = "upper";
  } else {
    textCase.value = "lower";
  }
}

function clickDelete() {
  result.value = [];
  if (outputUnfinish.value) {
    outputUnfinish.value = outputUnfinish.value.slice(0, -1);
  } else {
    outputFinish.value = outputFinish.value.slice(0, -1);
  }
}

function clickLanChange(lan) {
  outputUnfinish.value = "";
  activeLanguage.value = lan;
  result.value = [];
}

function clickEnter() {
  outputUnfinish.value = "";
  emits("enter", outputFinish.value);
  isTyping.value = false
}

function clickClear() {
  outputUnfinish.value = "";
  outputFinish.value = "";
}

function handleTouchDelete() {
  pressTimer.value = setTimeout(() => {
    keepDelete.value = setInterval(() => clickDelete(), 100)
  }, 500);
}

function handleLeaveDelete() {
  if(pressTimer.value) {
    clearTimeout(pressTimer.value);
    pressTimer.value = null
  }
  if(keepDelete.value) {
    clearInterval(keepDelete.value)
    keepDelete.value = null
  }
}

watch(result, () => {
  activeStartIndex.value = 0;
});

watch([outputFinish, outputUnfinish], ([newValue1, newValue2]) => {
  emits("value", newValue1+newValue2)
})

watch(toRef(props, 'closeKeyboard'), () => {
  isTyping.value = false
})

watch(activeLanguage, (newValue) => {
  switch (newValue) {
    case "zh":
      buttonWidth.value = "64px";
      buttonHeight.value = "72px";
      break;
    case "en":
      buttonWidth.value = "75px";
      buttonHeight.value = "88px";
      break;
    case "symbol":
      buttonWidth.value = "64px";
      buttonHeight.value = "72px";
      break;
    default:
      break;
  }
})

onMounted(() => {
  activeLanguage.value = props.defaultLan || 'zh'
  console.log(activeLanguage.value)
  if(props.defaultValue) {
    outputFinish.value = props.defaultValue
  }
  
})
</script>
<template>
  <div class="input-wrapper" :style="inputStyle" @click="clickInput">
    <div class="input" :style="{ maxWidth: sideTool ? '219px':'90%'}">
      <span class="animation-flashing" v-if="isTyping">|</span>
      <span style="direction: ltr;">{{ outputUnfinish }}</span>
      <span style="direction: ltr;">{{ outputFinish }}</span>
      <span
        class="placeholder"
        v-if="outputUnfinish.length + outputFinish.length === 0 && !isTyping"
        >{{ placeholder }}</span
      >
    </div>
  </div>
  <div class="text-limit" :style="{ height: inputStyle.height}" v-if="textLimit">{{ outputFinish.length + '/' + textLimit }}</div>
  <button class="search" type="button" @click="clickEnter" v-if="sideTool && !isTyping">
    <img :src="searchIcon" alt="" />
  </button>
  <button class="clear" type="button" @click="clickClear" v-if="sideTool && isTyping">
    <img :src="close" alt="" />
  </button>

  <div class="keyboard" :style="{ marginTop: keyboardMarginTop}" v-if="isTyping">
    <div class="result-wrapper">
      <ul class="result">
        <li v-if="activeStartIndex > 0">
          <button
            class="list-move left"
            type="button"
            @click="clickChangePage(false)"
          >
            <div class="chevron-left"></div>
          </button>
        </li>
        <li v-if="!result.length">
          <button type="button" @click="clickSelectPinyin(outputUnfinish)">
            {{ outputUnfinish }}
          </button>
        </li>
        <li v-for="text in defaultResultList" v-if="defaultResultList">
          <button type="button" @click="clickSelectDefault(text)">
            {{ text }}
          </button>
        </li>
        <li v-for="text in showResult" v-if="result.length">
          <button type="button" @click="clickSelectPinyin(text)">
            {{ text }}
          </button>
        </li>
        <li v-if="result.length - activeStartIndex >= 11">
          <button
            class="list-move right"
            type="button"
            @click="clickChangePage(true)"
          >
            <div class="chevron-right"></div>
          </button>
        </li>
      </ul>
      <button
        class="close"
        :style="{
          marginLeft:
            activeStartIndex > 0 && result.length - activeStartIndex < 11
              ? '30px'
              : '0px',
        }"
        type="button"
        @click="clickCloseKeyboard()"
      >
        <img :src="close" alt="" />
      </button>
    </div>
    <ul>
      <li
        v-for="item in activeLanguage === 'zh'
          ? zhKeyboard.list1
          : activeLanguage === 'en'
          ? enKeyboard.list1
          : symbolKeyboard.list1"
      >
        <button
          class="value-button"
          :style="{ width: buttonWidth, height: buttonHeight }"
          type="button"
          @click="clickKeyboard(item)"
        >
          {{ textCase === "lower" ? item : item.toUpperCase() }}
        </button>
      </li>
    </ul>
    <ul>
      <li
        v-for="item in activeLanguage === 'zh'
          ? zhKeyboard.list2
          : activeLanguage === 'en'
          ? enKeyboard.list2
          : symbolKeyboard.list2"
      >
        <button
          class="value-button"
          :style="{ width: buttonWidth, height: buttonHeight }"
          type="button"
          @click="clickKeyboard(item)"
        >
          {{ textCase === "lower" ? item : item.toUpperCase() }}
        </button>
      </li>
    </ul>
    <ul>
      <li
        v-for="item in activeLanguage === 'zh'
          ? zhKeyboard.list3
          : activeLanguage === 'en'
          ? enKeyboard.list3
          : symbolKeyboard.list3"
      >
        <button
          class="value-button"
          :style="{ width: buttonWidth, height: buttonHeight }"
          type="button"
          @click="clickKeyboard(item)"
        >
          {{ textCase === "lower" ? item : item.toUpperCase() }}
        </button>
      </li>
    </ul>
    <ul>
      <li>
        <button
          class="function-button cap"
          type="button"
          v-if="activeLanguage === 'en'"
          @click="clickChangeCase"
        >
          <img :src="capEmpty" alt="" v-show="textCase === 'lower'" />
          <img :src="capFill" alt="" v-show="textCase === 'upper'" />
        </button>
      </li>
      <li
        v-for="item in activeLanguage === 'zh'
          ? zhKeyboard.list4
          : activeLanguage === 'en'
          ? enKeyboard.list4
          : symbolKeyboard.list4"
      >
        <button
          class="value-button"
          :style="{ width: buttonWidth, height: buttonHeight }"
          type="button"
          @click="clickKeyboard(item)"
        >
          {{ textCase === "lower" ? item : item.toUpperCase() }}
        </button>
      </li>
      <li>
        <button
          class="function-button delete"
          :style="{
            width: activeLanguage === 'en' ? '88px' : '64px',
            height: buttonHeight,
          }"
          type="button"
          @click="clickDelete"
          @touchstart="handleTouchDelete"
          @touchend="handleLeaveDelete"
        >
          <SVGDelete :color="'#FFFFFF'" />
        </button>
      </li>
    </ul>
    <ul>
      <li v-if="activeLanguage !== 'symbol'">
        <button
          class="function-button"
          :class="{ btn_lan_lg: noLan.length, btn_lan: !noLan.length }"
          :style="{ height: buttonHeight }"
          type="button"
          @click="clickLanChange('symbol')"
        >
          {{ noLan.length ? '數字&符號':'?123' }}
        </button>
        
      </li>
      <li v-if="activeLanguage !== 'zh'&&!noLan.includes('zh')">
        <button
          class="function-button"
          :class="{ btn_lan_lg: noLan.length, btn_lan: !noLan.length }"
          :style="{ height: buttonHeight }"
          type="button"
          @click="clickLanChange('zh')"
        >
          中文
        </button>
      </li>
      <li v-if="activeLanguage !== 'en'&&!noLan.includes('en')">
        <button
          class="function-button"
          :class="{ btn_lan_lg: noLan.length, btn_lan: !noLan.length }"
          :style="{ height: buttonHeight }"
          type="button"
          @click="clickLanChange('en')"
        >
          {{noLan.length ? 'English':'EN'}}
        </button>
      </li>
      <li>
        <button
          class="value-button space"
          :style="{ height: buttonHeight }"
          type="button"
          @click="clickKeyboard('space')"
        >
          空格
        </button>
      </li>
      <li>
        <button
          class="function-button enter"
          :style="{ height: buttonHeight }"
          type="button"
          @click="clickEnter"
        >
          Enter
        </button>
      </li>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
.input-wrapper {
  font-family: GenSenRounded;
  font-weight: 500;
  width: 300px;
  height: 72px;
  border: 2px solid #bbbbbb;
  background-color: #ffffff;
  border-radius: 12px;
  display: flex;
  font-size: 36px;
  
  .input {
    position: relative;
    z-index: 20;
    // max-width: 219px;
    margin-left: 5px;
    width: fit-content;
    height: 100%;
    direction: rtl;
    text-align: left;
    padding-left: 12px;
    display: flex;
    align-items: center;
    white-space: nowrap;
    overflow: hidden;
    .animation-flashing {
      width: 0;
      margin-left: 10px;
      animation: flashing 1s steps(1, end) infinite;
      @keyframes flashing {
        0% {
          opacity: 1; /* 完全可見 */
        }
        50% {
          opacity: 0; /* 完全隱藏 */
        }
        100% {
          opacity: 1; /* 再次完全可見 */
        }
      }
    }
    .placeholder {
      font-family: GenSenRounded;
      font-weight: 500;
      font-size: 36px;
      color: #b7b7b7;
    }
  }
  
}
.text-limit {
  position: absolute;
  right: 32px;
  font-family: GenSenRounded;
  font-weight: 500;
  font-size: 36px;
  letter-spacing: 3.6px;
  color: #16414F;
  display: flex;
  align-items: center;
}
.search {
  position: absolute;
  z-index: 10;
  transform: translateX(230px);
  margin-top: 3px;
  border: none;
  background-color: transparent;
}
.clear {
  position: absolute;
  z-index: 20;
  transform: translateX(230px);
  margin-top: 10px;
  border: none;
  background-color: transparent;
}

.keyboard {
  position: fixed;
  z-index: 200;
  margin-top: 102px;
  left: calc((100% - 864px) / 2);
  width: 864px;
  aspect-ratio: 3/1;
  border-radius: 15px;
  background-color: #e8eaed;
  box-shadow: 0px -1.6px 12.8px 0px #00000040;

  .result-wrapper {
    height: 96px;
    display: flex;
    align-items: center;
    .result {
      display: flex;
      justify-content: start;
      width: calc(100% - 90px);
      height: 100%;
      overflow-x: hidden;
      font-size: 38.4px;
      padding-left: 20px;
      li {
        display: flex;
        align-items: center;
        margin: 0;
        margin-right: 10px;
        button {
          box-shadow: none;
        }
        .list-move {
          width: 67.2px;
          height: 67.2px;
          background-color: #ffffff;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0px 2.8px 5.6px 0px #00000045;
          &:active {
            background-color: #C2C2C2;
          }
          &.left {
          }
          &.right {
            margin-right: 0;
          }

          .chevron-left {
            --unit: 4px;
            width: calc(var(--unit) * 5);
            height: calc(var(--unit) * 8);
            background-color: #666666;
            clip-path: polygon(
              calc(100% - var(--unit)) 0,
              100% var(--unit),
              calc(var(--unit) * 2) 50%,
              100% calc(100% - var(--unit)),
              calc(100% - var(--unit)) 100%,
              0 50%
            );
            margin-right: var(--unit);
          }
          .chevron-right {
            --unit: 4px;
            width: calc(var(--unit) * 5);
            height: calc(var(--unit) * 8);
            background-color: #666666;
            clip-path: polygon(
              var(--unit) 0,
              100% 50%,
              var(--unit) 100%,
              0 calc(100% - var(--unit)),
              calc(100% - var(--unit) * 2) 50%,
              0 var(--unit)
            );
            margin-left: var(--unit);
          }
        }
      }
    }
    .close {
      width: 90px;
      height: 64px;
      border: none;
      border-left: 1.6px solid rgba(0, 0, 0, 0.1);
      background-color: transparent;
    }
  }

  ul {
    display: flex;
    justify-content: center;
    li {
      margin: 5px;
      margin-bottom: 24px;
      button {
        font-family: GenSenRounded;
        font-size: 38.4px;
        background-color: transparent;
        border: none;
        border-radius: 12.62px;
        box-shadow: 0px 2.52px 0px 0px #0000004d;
        white-space: nowrap;
      }
      .value-button {
        width: 75px;
        background-color: #FFFFFF;
        &.space {
          width: 416px;
        }
        &:active {
          background-color: #C2C2C2;
        }
      }
      .function-button {
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 32px;
        padding: 10px;
        color: #ffffff;
        background-color: #393334;
        &:active {
          background-color: #5B5858;
        }
      }
      .function-button.btn_lan {
        width: 96px;
      }
      .function-button.btn_lan_lg {
        width: 200px;
      }
      .function-button.enter {
        width: 200px;
        background-color: #01D9D8;
        &:active {
          background-color: #52EBEA;
        }
      }
      .function-button.cap {
        width: 85px;
        height: 85px;
      }
      
    }
  }
}
</style>
