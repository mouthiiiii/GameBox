<script setup>
import { ref, computed, onMounted, watch, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import Dialog from "../components/Dialog.vue";

import iconStart from "../assets/icon/start.svg";
import iconCaption from "../assets/icon/caption.svg";
import iconReplay from "../assets/icon/replay.svg";
import iconLeave from "../assets/icon/leave.svg";
import iconRank from "../assets/icon/rank.svg";
import pause from "../assets/pause.svg";
import play from "../assets/play.svg";
import hpSlot from "../assets/hp-slot.png";
import hpFill from "../assets/hp-fill.svg";
import arrow from "../assets/arrow.svg";

import bgBottom from "../assets/stairsDown/material/background_bottom.png";
import cloud1 from "../assets/stairsDown/material/cloud1.png";
import cloud2 from "../assets/stairsDown/material/cloud2.png";
import cloud3 from "../assets/stairsDown/material/cloud3.png";
import chamNormal from "../assets/stairsDown/role/cham_normal.png";
import chamDie from "../assets/stairsDown/test/die.png";
import chamLeft1 from "../assets/stairsDown/role/cham_left1.png";
import chamLeft2 from "../assets/stairsDown/role/cham_left2.png";
import chamRight1 from "../assets/stairsDown/role/cham_right1.png";
import chamRight2 from "../assets/stairsDown/role/cham_right2.png";
import stair from "../assets/stairsDown/material/stairs.png";
import spikeStair from "../assets/stairsDown/material/spike_stairs.png";
import spikeStairTop from "../assets/stairsDown/material/spike_top.png";

let countFn = null;
let preparationFn = null;
let preparationBackFn = null;

const router = useRouter();

const illustrateList = [
  "1.點擊螢幕左右側控制人物移動",
  "2.躲避尖刺",
  "3.不要往下墜",
  "4.下越多層活越久得分越高",
];

const count = ref(0);

const illustrateAction = ref(false);

const gameStatus = ref(true);

const preparation = ref(3); // 暫停後的倒數
const isPreparating = ref(false); // 正在準備的倒數中

const amountLife = 5; // 總血量
const activeLife = ref(5); // 當前血量

const btnRightActive = ref(false);
const btnLeftActive = ref(false);

const formattedCount = computed(() => {
  return count.value.toString().padStart(5, "0");
});

const lifeStatus = computed(() => {
  let arr = new Array(amountLife);
  for (let i = 0; i < arr.length; i++) {
    if (i < activeLife.value) {
      arr[i] = true;
    }
  }
  return arr;
});

const gameCanvas = ref(null);
const isGameOver = ref(false);

let gameLoop;

const player = {
  x: 495,
  y: 600,
  width: 90,
  height: 160,
  color: "blue",
  speedX: 0,
  speedY: 5,
  gravity: 0.5,
  jumpPower: -14,
  onGround: false,
};

let backgroundImage = new Image();
let cloudImage1 = new Image();
let cloudImage2 = new Image();
let cloudImage3 = new Image();
let playerImage = new Image();
let stairImage = new Image();
let spikeStairsImage = new Image();
let spikeTopImage = new Image();
backgroundImage.src = bgBottom;
cloudImage1.src = cloud1;
cloudImage2.src = cloud2;
cloudImage3.src = cloud3;
playerImage.src = chamNormal;
stairImage.src = stair;
spikeStairsImage.src = spikeStair;
spikeTopImage.src = spikeStairTop;

let roleGoRightAnimation = null;
let roleGoLeftAnimation = null;

let stairs = [],
  spikeStairs = [];
const stairWidth = 240;
const stairHeight = 40;
const stairGap = 50;
const stairSpeed = ref(4); // 樓梯向上移動的速度
const stairAmount = 7; // 梯子總數

function loadImage(image) {
  return new Promise((resolve, reject) => {
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Image failed to load"));
  });
}

function loadAllImages() {
  return Promise.all([
    loadImage(backgroundImage),
    loadImage(cloudImage1),
    loadImage(cloudImage2),
    loadImage(cloudImage3),
    loadImage(playerImage),
    loadImage(stairImage),
    loadImage(spikeStairsImage),
    loadImage(spikeTopImage)
  ]);
}

function createStairs() {
  console.log("Creating stairs...");
  stairs = [];
  stairs.push({
    x: 420, // 固定的 X 座標
    y: 760, // 固定的 Y 座標，靠近底部
    width: 240, // 階梯寬度
    height: 40, // 階梯高度
  });
  for (let i = 1; i < stairAmount; i++) {
    let newStair;
    let isOverlapping;

    do {
      isOverlapping = false;
      newStair = {
        x: Math.random() * (gameCanvas.value.width - stairWidth),
        y: Math.random() * (gameCanvas.value.height - stairHeight),
        width: 240,
        height: 40,
      };

      // 檢查與所有已生成階梯的重疊
      for (const stair of stairs) {
        const xDistance = Math.abs(newStair.x - stair.x);
        const yDistance = Math.abs(newStair.y - stair.y);
        if (xDistance < stairWidth + 240 && yDistance < stairHeight + 50) {
          isOverlapping = true; // 發生重疊
          break;
        }
      }
    } while (isOverlapping);

    stairs.push(newStair);
  }
}
function drawBackground(ctx) {
  const bgWidth = gameCanvas.value.width; // 設定背景圖片的寬度為畫布寬度
  const bgHeight = 500; // 假設設定背景圖片的高度為 500px
  const bgX = 0;
  const bgY = gameCanvas.value.height - bgHeight; // 放置在畫布底部
  if (backgroundImage.complete) {
    ctx.drawImage(backgroundImage, bgX, bgY, bgWidth, bgHeight);
  }
  if (cloudImage1.complete) {
    ctx.drawImage(
      cloudImage1,
      -100,
      gameCanvas.value.height / 2 - 261,
      457,
      261
    );
  }
  if (cloudImage2.complete) {
    ctx.drawImage(cloudImage2, 398, 1033, 290, 154);
  }
  if (cloudImage3.complete) {
    ctx.drawImage(cloudImage3, 607, 407, 802, 309);
  }
}

function drawPlayer(ctx) {
  // 確保圖片已載入再繪製
  if (playerImage.complete) {
    ctx.drawImage(playerImage, player.x, player.y, player.width, player.height);
  }
}

function drawStairs(ctx) {
  stairs.forEach((stair) => {
    if (stairImage.complete) {
      ctx.drawImage(stairImage, stair.x, stair.y, stair.width, stair.height);
    }
  });
  spikeStairs.forEach((stair) => {
    if (spikeStairsImage.complete) {
      ctx.drawImage(
        spikeStairsImage,
        stair.x,
        stair.y,
        stair.width,
        stair.height
      );
    }
  });
}

function handleCollision() {
  player.onGround = false;

  stairs.forEach((stair) => {
    const playerBottom = player.y + player.height;
    const isAboveStair =
      playerBottom <= stair.y + stair.height &&
      playerBottom + player.speedY >= stair.y;
    const isOnStairHorizontally =
      player.x + player.width > stair.x && player.x < stair.x + stair.width;

    if (isAboveStair && isOnStairHorizontally && player.y > 90) {
      player.y = stair.y - player.height; // 把角色放在樓梯上
      player.speedY = stairSpeed.value; // 讓角色跟隨樓梯速度移動
      player.onGround = true;
    }
  });

  if (!player.onGround) {
    player.speedY += player.gravity; // 角色自由下墜
  }

  if (player.y < 90) {
    player.y += stairHeight;
    activeLife.value--;
    player.speedY += player.gravity; // 角色自由下墜
  }
}

function checkGameOver() {
  if (activeLife.value <= 0 || player.y > gameCanvas.value.height) {
    playerImage.src = chamDie;
    clearInterval(countFn);
    cancelAnimationFrame(gameLoop);
    isGameOver.value = true;
    setTimeout(() => {}, 500);
  }
}

function update() {
  if (!gameStatus.value) return;

  const ctx = gameCanvas.value.getContext("2d");
  ctx.clearRect(0, 0, gameCanvas.value.width, gameCanvas.value.height);

  drawBackground(ctx);

  // 更新樓梯位置
  stairs.forEach((stair) => {
    stair.y -= stairSpeed.value;
    if (stair.y < -stairHeight) {
      stair.y = gameCanvas.value.height;
      stair.x = Math.random() * (gameCanvas.value.width - stairWidth);
    }
  });

  // 更新角色位置
  player.x += player.speedX;
  player.y += player.speedY;

  // 增加邊界檢查
  if (player.x < 0) {
    player.x = 0;
  } else if (player.x + player.width > gameCanvas.value.width) {
    player.x = gameCanvas.value.width - player.width;
  }

  handleCollision();
  checkGameOver();

  drawStairs(ctx);
  drawPlayer(ctx);
  if (spikeTopImage.complete) {
    ctx.drawImage(spikeTopImage, 0, 0, gameCanvas.value.width, 100);
  }

  if (!isGameOver.value) {
    gameLoop = requestAnimationFrame(update);
  }
}

function handleKeydown(event) {
  if (event.key === "ArrowLeft") {
    player.speedX = -5;
    roleGoLeftAnimation = setInterval(() => {
      if (playerImage.src === chamLeft1) {
        playerImage.src = chamLeft2;
      } else {
      }
    }, 500);
    playerImage.src = chamLeft1;
  } else if (event.key === "ArrowRight") {
    player.speedX = 5;
    clearInterval(roleGoLeftAnimation);
    playerImage.src = chamRight1;
  } else if (event.key === " ") {
    if (player.onGround) {
      player.speedY = player.jumpPower;
      player.onGround = false;
      playerImage.src = chamNormal;
    }
  }
}

function handleKeyup(event) {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    player.speedX = 0;
    clearInterval(roleGoLeftAnimation);
    playerImage.src = chamNormal;
  }
}

function roleGoLeft() {
  clearInterval(roleGoRightAnimation);
  roleGoRightAnimation = null;
  btnLeftActive.value = true;
  player.speedX = -5;
  playerImage.src = chamLeft1;
  // roleGoLeftAnimation = setInterval(() => {
  //   if (playerImage.src === chamLeft1) {
  //     playerImage.src = chamLeft2;
  //   } else {
  //     playerImage.src = chamLeft1;
  //   }
  // }, 150);
}

function roleGoRight() {
  clearInterval(roleGoLeftAnimation);
  roleGoLeftAnimation = null;
  btnRightActive.value = true;
  player.speedX = 5;
  playerImage.src = chamRight1;
  // roleGoRightAnimation = setInterval(() => {
  //   if (playerImage.src === chamRight1) {
  //     playerImage.src = chamRight2;
  //   } else {
  //     playerImage.src = chamRight1;
  //   }
  // }, 150);
}

function roleStop() {
  player.speedX = 0;
  clearInterval(roleGoLeftAnimation);
  clearInterval(roleGoRightAnimation);
  roleGoLeftAnimation = null;
  roleGoRightAnimation = null;
  btnRightActive.value = false;
  btnLeftActive.value = false;
  playerImage.src = chamNormal;
}

function restartGame() {
  playerImage.src = chamNormal;
  count.value = 0;
  player.x = 495;
  player.y = 300;
  player.speedX = 0;
  player.speedY = 5;
  isGameOver.value = false;
  stairs = [];
  createStairs();
  gameStatus.value = true;
}

function clickChangeGameStatus() {
  gameStatus.value = !gameStatus.value;
}

function clickContinue() {
  gameStatus.value = true;
  if (illustrateAction.value) {
    illustrateAction.value = false;
  }
}

function clickRestart() {
  router.push("/Loading");
}

function clickIllustrate() {
  illustrateAction.value = true;
}

function clickCloseIllustrate() {
  illustrateAction.value = false;
}

function clickLeave() {
  router.push("/");
}

function clickGoRankList() {
  router.push({
    path: "/SendEmail",
    query: {
      score: count.value,
    },
  });
}

onMounted(() => {
  loadAllImages()
  .then(() => {
    const canvas = gameCanvas.value;
    console.log(canvas);
    canvas.width = 1080;
    canvas.height = 1720;
  
    // 更新角色位置
    player.x += player.speedX;
    player.y += player.speedY;
    const ctx = canvas.getContext("2d");
  
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    createStairs();
    drawBackground(ctx);
    drawStairs(ctx);
    drawPlayer(ctx);
    if (spikeTopImage.complete) {
      ctx.drawImage(spikeTopImage, 0, 0, canvas.width, 100);
    }
  
    window.addEventListener("keydown", handleKeydown);
    window.addEventListener("keyup", handleKeyup);
  })
});
onBeforeUnmount(() => {
  clearInterval(countFn);
  clearInterval(preparationFn);
  cancelAnimationFrame(gameLoop);
});
watch(
  gameStatus,
  (newValue) => {
    if (newValue) {
      preparation.value = 3;
      isPreparating.value = true;
      preparationFn = setInterval(() => {
        preparation.value--;
      }, 1000);
      preparationBackFn = setTimeout(() => {
        countFn = setInterval(() => {
          if (gameStatus.value) {
            count.value++;
          }
        }, 1000);
        update();
        isPreparating.value = false;
        clearInterval(preparationFn);
      }, 4000);
    } else {
      clearInterval(countFn);
      clearInterval(preparationFn);
      clearTimeout(preparationBackFn);
    }
  },
  {
    immediate: true,
  }
);
watch(count, (newValue) => {
  for (let i = 1; i <= 4; i++) {
    if (newValue === 30 * i) {
      stairSpeed.value += 0.5;
    }
  }

  if (stairSpeed.value <= 10) {
    stairSpeed.value += 0.03
    console.log(stairSpeed.value)
  }
  // if(newValue === 10 || newValue === 20) {
  //   stairs.shift()
  // }
});
</script>
<template>
  <div class="mask" v-if="isGameOver || !gameStatus"></div>
  <Dialog
    class="dialog-score"
    title="你的分數"
    :customStyle="{
      height: '444px',
    }"
    :style="{ top: isGameOver ? 'calc(50% - 384px)' : '100%' }"
  >
    <div class="score">{{ formattedCount }}</div>
    <div class="score-action bottom-outside">
      <button
        class="circle-btn success-btn"
        type="button"
        @click="clickRestart"
      >
        <img :src="iconReplay" alt="" />
      </button>
      <button
        class="oval-btn success-btn"
        type="button"
        @click="clickGoRankList"
      >
        <img :src="iconRank" alt="" />
        <div>進入排行榜</div>
      </button>
    </div>
  </Dialog>

  <Dialog
    class="dialog-stop"
    title="遊戲暫停"
    :style="{ top: gameStatus ? '100%' : 'calc(50% - 605px)' }"
  >
    <div class="bookmark" v-if="illustrateAction">
      <button type="button" @click="clickCloseIllustrate">返回</button>
    </div>
    <ul class="illustrate" :style="{ opacity: illustrateAction ? '1' : '0' }">
      <li
        v-for="illustrate in illustrateList"
        :style="{ opacity: illustrateAction ? '1' : '0' }"
      >
        {{ illustrate }}
      </li>
    </ul>
    <ul class="dialog-wrapper">
      <li
        class="btn success-btn"
        :class="{
          animation_largeIn: !gameStatus,
          mode_illustrate: illustrateAction,
        }"
      >
        <button type="button" @click="clickContinue">
          <img :src="iconStart" alt="" />
          <div>繼續遊戲</div>
        </button>
      </li>
      <li
        class="btn success-btn"
        :class="{
          animation_largeIn: !gameStatus,
          mode_illustrate: illustrateAction,
        }"
      >
        <button type="button" @click="clickRestart">
          <img :src="iconReplay" alt="" />
          <div>重新開始</div>
        </button>
      </li>
      <li
        class="btn success-btn"
        :class="{
          animation_largeIn: !gameStatus,
          mode_illustrate: illustrateAction,
        }"
      >
        <button type="button" @click="clickIllustrate">
          <img :src="iconCaption" alt="" />
          <div>遊戲說明</div>
        </button>
      </li>
      <li class="btn warn-btn" :class="{ animation_largeIn: !gameStatus }">
        <button type="button" @click="clickLeave">
          <img :src="iconLeave" alt="" />
          <div>離開</div>
        </button>
      </li>
    </ul>
  </Dialog>
  <div class="header">
    <ul class="hp">
      <li v-for="life in lifeStatus">
        <img
          :src="hpFill"
          class="active-hp"
          :style="{ transform: life ? 'scale(1)' : 'scale(0)' }"
          alt=""
        />
        <img :src="hpSlot" alt="" />
      </li>
    </ul>
    <div class="grades">
      <div>時間</div>
      <div class="count">{{ formattedCount }}</div>
    </div>
    <div>
      <button type="button" @click="clickChangeGameStatus()">
        <img :src="pause" v-if="gameStatus" alt="" />
        <img :src="play" v-if="!gameStatus" alt="" />
      </button>
    </div>
  </div>
  <div
    class="preparation"
    :style="{ backgroundColor: preparation ? '#00000066' : 'transparent' }"
    v-if="isPreparating"
  >
    {{ preparation || "GO!" }}
  </div>
  <div class="game-container">
    <div class="controller">
      <button
        class="control"
        type="button"
        @pointerdown.prevent="roleGoLeft"
        @pointerup="roleStop"
        @pointerleave="roleStop"
        @pointercancel="roleStop"
        style="touch-action: none"
        @contextmenu.prevent
      >
        <div
          class="keyboard-btn left"
          :style="{
            background: btnLeftActive
              ? '#02EAE4'
              : 'linear-gradient(180deg, #02EAE4 0%, #00EBE5 25.5%, #00D9D8 25.51%, #01D9D8 64.5%, #00C9C1 64.51%, #00C9C1 92.5%)',
          }"
        >
          <img :src="arrow" alt="" />
        </div>
      </button>
      <button
        class="control"
        type="button"
        @pointerdown.prevent="roleGoRight"
        @pointerup="roleStop"
        @pointerleave="roleStop"
        @pointercancel="roleStop"
        style="touch-action: none"
        @contextmenu.prevent
      >
        <div
          class="keyboard-btn right"
          :style="{
            background: btnRightActive
              ? '#02EAE4'
              : 'linear-gradient(180deg, #02EAE4 0%, #00EBE5 25.5%, #00D9D8 25.51%, #01D9D8 64.5%, #00C9C1 64.51%, #00C9C1 92.5%)',
          }"
        >
          <img :src="arrow" alt="" />
        </div>
      </button>
    </div>
    <canvas ref="gameCanvas" width="1080" height="1720"></canvas>
  </div>
</template>
<style lang="scss" scoped>
.mask {
  position: absolute;
  z-index: 998;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: #ffffff66;
}

.dialog-score {
  position: absolute;
  z-index: 999;
  left: calc(50% - 400px);
  transition: top 0.3s;
  .score {
    margin-top: 50px;
    font-family: GenSenRounded;
    font-weight: 700;
    font-size: 160px;
    color: #ffffff;
  }
  .score-action {
    display: flex;
    justify-content: center;
    align-items: center;

    .circle-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      width: 112px;
      height: 112px;
      margin-right: 24px;
    }
    .oval-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: GenSenRounded;
      font-weight: 700;
      font-size: 64px;
      letter-spacing: 19.2px;
      color: #ffffff;
      width: 582px;
      height: 112px;
      border-radius: 91px;
      img {
        margin-right: 20px;
      }
    }
  }
  .bottom-outside {
    position: absolute;
    bottom: -212px;
  }
}
.dialog-stop {
  position: absolute;
  z-index: 999;
  left: calc(50% - 400px);
  transition: top 0.3s;
  .bookmark {
    position: absolute;
    margin-left: -710px;
    margin-bottom: -720px;
    width: 147.5px;
    height: 104px;
    background-color: #ff4867;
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
      background-color: #c8022b;
      clip-path: polygon(100% 0, 100% 100%, 0 100%);
    }
    button {
      font-family: GenSenRounded;
      font-weight: 700;
      font-size: 40px;
      letter-spacing: 12px;
      color: #ffffff;
    }
  }
  .illustrate {
    position: absolute;
    margin-top: -250px;

    li {
      font-family: GenSenRounded;
      font-weight: 700;
      font-size: 40px;
      letter-spacing: 4px;
      color: #ffffff;
      margin-bottom: 42px;
      transition: opacity 0.3s;
      transition-delay: 0.3s;
    }
  }
  .dialog-wrapper {
    display: flex;
    flex-direction: column;
    justify-content: end;
    height: 100%;
    margin-bottom: 150px;
    .mode_illustrate {
      margin-bottom: -112px !important;
    }
    .btn {
      position: relative;
      @for $i from 1 through 4 {
        &:nth-of-type(#{$i}) {
          z-index: (4 - $i) * 1 !important;
        }
      }
      width: 500px;
      height: 112px;
      border-radius: 91px;
      box-sizing: border-box;
      display: flex;
      justify-content: center;
      align-items: center;
      transform: scale(0.3);
      transition: margin-bottom 0.3s;
      &:not(&:last-of-type) {
        margin-bottom: 64px;
      }
      &.animation_largeIn {
        animation: largeIn 0.3s forwards;
        animation-delay: largeIn 0.2s;
      }
      @keyframes largeIn {
        0% {
          transform: scale(0.3);
        }
        90% {
          transform: scale(1.1);
        }
        100% {
          transform: scale(1);
        }
      }
      button {
        font-family: GenSenRounded;
        font-weight: 700;
        font-size: 64px;
        letter-spacing: 19.2px;
        color: #ffffff;
        display: flex;
        padding: 0;
      }

      img {
        margin-right: 20px;
      }
    }
  }
}
.header {
  height: 180px;
  padding-right: 48px;
  padding-left: 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-image: url(../assets/bgBrick.png);
  background-color: #8eb9c7;
  .hp {
    display: flex;
    .active-hp {
      position: absolute;
      transition: transform 0.3s;
    }
  }
  .grades {
    display: flex;
    font-family: GenSenRounded;
    font-weight: 700;
    font-size: 64px;
    color: #ffffff;
    text-shadow: -3px -3px 0 #16414f, 3px -3px 0 #16414f,
            -3px 3px 0 #16414f, 3px 3px 0 #16414f;
    .count {
      margin-left: 40px;
    }
  }
}
.preparation {
  position: absolute;
  z-index: 10;
  left: calc(50% - 60px);
  top: calc(50vh - 60px);
  display: flex;
  justify-content: center;
  align-items: center;
  width: 120px;
  height: 120px;
  background-color: #00000066;
  border-radius: 12px;
  font-family: GenSenRounded;
  font-weight: 700;
  font-size: 96px;
  color: #ffffff;
}
.game-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 1720px;
  position: relative;
  background-color: #f0f0f0;
  user-select: none;
}
canvas {
  background: linear-gradient(to bottom, #2dbdef 0, #60c6ee 50%, #8bd2f0 100%);
}
.controller {
  position: absolute;
  width: 100%;
  height: 1720px;
  display: flex;
  justify-content: space-between;
  background-color: transparent;
  button {
    width: 50%;
    height: 100%;
    background-color: transparent;
    -webkit-tap-highlight-color: transparent;
    &:focus {
      outline: none;
    }
    &:active {
      border-color: transparent;
    }
  }
}
.control {
  padding: 10px 20px;
  font-size: 18px;
  background-color: white;
  border: none;
  cursor: pointer;
  .keyboard-btn {
    position: absolute;
    bottom: 127px;
    width: 160px;
    height: 160px;
    border-radius: 50%;
    border: 2px solid #048298;
    // background: linear-gradient(180deg, #02EAE4 0%, #00EBE5 25.5%, #00D9D8 25.51%, #01D9D8 64.5%, #00C9C1 64.51%, #00C9C1 92.5%);
    box-shadow: 4.8px 9.6px 9.6px 0px #00000040, 0px 12px 0px 0px #048298,
      0px -8px 0px 0px #ffffff inset;
    display: flex;
    justify-content: center;
    align-items: center;
    &:active {
      // background: #02EAE4;
    }
    img {
      margin-bottom: 9.6px;
    }
    &.left {
      left: 37px;
    }
    &.right {
      right: 37px;
      img {
        transform: scaleX(-1);
      }
    }
  }
}
</style>
