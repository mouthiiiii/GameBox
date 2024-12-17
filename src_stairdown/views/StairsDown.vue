<script setup>
import { ref, computed, onMounted, watch } from "vue";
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

const router = useRouter();

const count = ref(0);

const gameStatus = ref(true);

const amountLife = 5; // 總血量
const activeLife = ref(5); // 當前血量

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
  console.log(activeLife.value);
  console.log(arr);
  return arr;
});

const gameCanvas = ref(null);
const isGameOver = ref(false);

let gameLoop;

const player = {
  x: 495,
  y: 300,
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
backgroundImage.src = bgBottom;
let cloudImage1 = new Image();
cloudImage1.src = cloud1;
let cloudImage2 = new Image();
cloudImage2.src = cloud2;
let cloudImage3 = new Image();
cloudImage3.src = cloud3;
let playerImage = new Image();
playerImage.src = chamNormal;
let stairImage = new Image();
stairImage.src = stair;
let spikeStairsImage = new Image();
spikeStairsImage.src = spikeStair;
let spikeTopImage = new Image();
spikeTopImage.src = spikeStairTop;

let roleGoRightAnimation = null;
let roleGoLeftAnimation = null;

let stairs = [],
  spikeStairs = [];
const stairWidth = 240;
const stairHeight = 40;
const stairGap = 240;
const stairSpeed = 2; // 樓梯向上移動的速度

function createStairs() {
  stairs = [];
  spikeStairs = [];
  stairs.push({
    x: 420,
    y: 460,
    width: stairWidth,
    height: stairHeight,
    color: "green",
  });
  for (let i = 0; i < 9; i++) {
    console.log(i, i % 3);
    stairs.push({
      x: Math.random() * (gameCanvas.value.width - stairWidth),
      y: i * stairGap,
      width: stairWidth,
      height: stairHeight,
      color: "green",
    });

    // spikeStairs.push({
    //   x: Math.random() * (gameCanvas.value.width - stairWidth),
    //   y: i * stairGap + stairGap / 2, // 使其與普通樓梯錯開
    //   width: stairWidth,
    //   height: stairHeight*2 ,
    // })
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

    if (isAboveStair && isOnStairHorizontally) {
      player.y = stair.y - player.height; // 把角色放在樓梯上
      player.speedY = stairSpeed; // 讓角色跟隨樓梯速度移動
      player.onGround = true;
    }
  });

  if (!player.onGround) {
    player.speedY += player.gravity; // 角色自由下墜
  }
}

function checkGameOver() {
  if (player.y < 90 || player.y > gameCanvas.value.height) {
    playerImage.src = chamDie;
    clearInterval(countFn);
    cancelAnimationFrame(gameLoop);
    isGameOver.value = true;
    setTimeout(() => {}, 500);
  }
}

function update() {
  if(!gameStatus.value) return

  const ctx = gameCanvas.value.getContext("2d");
  ctx.clearRect(0, 0, gameCanvas.value.width, gameCanvas.value.height);

  drawBackground(ctx);

  // 更新樓梯位置
  stairs.forEach((stair) => {
    stair.y -= stairSpeed;
    if (stair.y < -stairHeight) {
      stair.y = gameCanvas.value.height;
      stair.x = Math.random() * (gameCanvas.value.width - stairWidth);
    }
  });

  // spikeStairs.forEach((stair) => {
  //   stair.y -= stairSpeed;
  //   if (stair.y < -stairHeight) {
  //     stair.y = gameCanvas.value.height;
  //     stair.x = Math.random() * (gameCanvas.value.width - stairWidth);
  //   }
  // });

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
  player.speedX = -5;
  playerImage.src = chamLeft1;
  roleGoLeftAnimation = setInterval(() => {
    if (playerImage.src === chamLeft1) {
      playerImage.src = chamLeft2;
    } else {
      playerImage.src = chamLeft1;
    }
  }, 150);
}

function roleGoRight() {
  clearInterval(roleGoLeftAnimation);
  roleGoLeftAnimation = null;
  player.speedX = 5;
  playerImage.src = chamRight1;
  roleGoRightAnimation = setInterval(() => {
    if (playerImage.src === chamRight1) {
      playerImage.src = chamRight2;
    } else {
      playerImage.src = chamRight1;
    }
  }, 150);
}

function roleStop() {
  player.speedX = 0;
  clearInterval(roleGoLeftAnimation);
  clearInterval(roleGoRightAnimation);
  roleGoLeftAnimation = null;
  roleGoRightAnimation = null;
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
  countFn = setInterval(() => {
    count.value++;
  }, 1000);
  createStairs();
  update();
}

function clickChangeGameStatus() {
  gameStatus.value = !gameStatus.value;
}

function clickContinue() {
  gameStatus.value = true;
}

function clickRestart() {
  gameStatus.value = true;
  restartGame();
}

function clickIllustrate () {}

function clickLeave () {
  router.push("/");
}

function clickGoRankList () {
  router.push("/RankList")
}

onMounted(() => {
  const canvas = gameCanvas.value;
  canvas.width = 1080;
  canvas.height = 1720;

  // stairs.push({
  //   x: 420,
  //   y: 460,
  //   width: stairWidth,
  //   height: stairHeight,
  //   color: 'green'
  // })
  createStairs();
  // setTimeout(() => {

  // }, 1000);
  update();
  countFn = setInterval(() => {
    if (gameStatus.value) {
      count.value++;
    }
  }, 1000);

  window.addEventListener("keydown", handleKeydown);
  window.addEventListener("keyup", handleKeyup);
});
watch(gameStatus, (newValue) => {
  if(newValue) {
    update()
  }
})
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
    <button class="btn success-btn bottom-outside" type="button" @click="clickGoRankList">
      <img :src="iconRank" alt="">
      <div>進入排行榜</div>
    </button>
  </Dialog>
  <Dialog
    class="dialog-stop"
    title="遊戲暫停"
    :style="{ top: gameStatus ? '100%' : 'calc(50% - 605px)' }"
  >
    <ul class="dialog-wrapper">
      <li>
        <button class="btn success-btn" type="button" @click="clickContinue">
          <img :src="iconStart" alt="" />
          <div>繼續遊戲</div>
        </button>
      </li>
      <li>
        <button class="btn success-btn" type="button" @click="clickRestart">
          <img :src="iconReplay" alt="" />
          <div>重新開始</div>
        </button>
      </li>
      <li>
        <button class="btn success-btn" type="button" @click="clickIllustrate">
          <img :src="iconCaption" alt="" />
          <div>遊戲說明</div>
        </button>
      </li>
      <li>
        <button class="btn warn-btn" type="button" @click="clickLeave">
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
      <div>階梯</div>
      <div class="count">{{ formattedCount }}</div>
    </div>
    <div>
      <button type="button" @click="clickChangeGameStatus()">
        <img :src="pause" v-if="gameStatus" alt="" />
        <img :src="play" v-if="!gameStatus" alt="" />
      </button>
    </div>
  </div>
  <div class="game-container">
    <div class="controller">
      <button
        class="control"
        type="button"
        @touchstart="roleGoLeft"
        @touchend="roleStop"
        @contextmenu.prevent
      ></button>
      <button
        class="control"
        type="button"
        @touchstart="roleGoRight"
        @touchend="roleStop"
        @contextmenu.prevent
      ></button>
    </div>
    <canvas ref="gameCanvas" width="1080" height="1720"></canvas>
    <!-- <div v-if="isGameOver" class="overlay">
      <button @click="restartGame">重新開始</button>
    </div> -->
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
  background-color: #FFFFFF66;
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
  .btn {
    width: 708px;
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
  .dialog-wrapper {
    margin-top: 111px;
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
      color: #ffffff;
      margin-bottom: 56px;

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
    .count {
      margin-left: 40px;
    }
  }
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
.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
}
.control {
  padding: 10px 20px;
  font-size: 18px;
  background-color: white;
  border: none;
  cursor: pointer;
}
</style>
