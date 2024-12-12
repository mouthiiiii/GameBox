<template>
  <div class="count">{{ count }} m</div>
  <div class="game-container">
    <div class="controller">
      <button type="button" @touchstart="roleGoLeft" @touchend="roleStop" @contextmenu.prevent></button>
      <button type="button" @touchstart="roleGoRight" @touchend="roleStop" @contextmenu.prevent></button>
    </div>
    <canvas ref="gameCanvas" width="1080" height="1720"></canvas>
    <div v-if="isGameOver" class="overlay">
      <button @click="restartGame">重新開始</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';

let countFn = null

const count = ref(0)

const gameCanvas = ref(null);
const isGameOver = ref(false);

let gameLoop;

const player = {
  x: 495,
  y: 300,
  width: 90,
  height: 160,
  color: 'blue',
  speedX: 0,
  speedY: 5,
  gravity: 0.5,
  jumpPower: -14,
  onGround: false,
};

let backgroundImage = new Image();
backgroundImage.src = '/src_stairdown/assets/stairsDown/material/background_bottom.png'
let cloudImage1 = new Image();
cloudImage1.src = '/src_stairdown/assets/stairsDown/material/cloud1.png'
let cloudImage2 = new Image();
cloudImage2.src = '/src_stairdown/assets/stairsDown/material/cloud2.png'
let cloudImage3 = new Image();
cloudImage3.src = '/src_stairdown/assets/stairsDown/material/cloud3.png'
let playerImage = new Image();
playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_normal.png'
let stairImage = new Image();
stairImage.src = '/src_stairdown/assets/stairsDown/material/stairs.png'
let spikeStairsImage = new Image();
spikeStairsImage.src = '/src_stairdown/assets/stairsDown/material/spike_stairs.png'
let spikeTopImage = new Image();
spikeTopImage.src = '/src_stairdown/assets/stairsDown/material/spike_top.png'

let roleGoRightAnimation = null;
let roleGoLeftAnimation = null;

let stairs = [], spikeStairs = [];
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
    color: 'green'
  })
  for (let i = 0; i < 9; i++) {
    console.log(i, i%3)
    stairs.push({
      x: Math.random() * (gameCanvas.value.width - stairWidth),
      y: i * stairGap,
      width: stairWidth,
      height: stairHeight,
      color: 'green',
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
    ctx.drawImage(cloudImage1, -100, gameCanvas.value.height / 2 - 261, 457, 261);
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
  stairs.forEach(stair => {
    if (stairImage.complete) {
      ctx.drawImage(stairImage, stair.x, stair.y, stair.width, stair.height);
    }
  });
  spikeStairs.forEach(stair => {
    if (spikeStairsImage.complete) {
      ctx.drawImage(spikeStairsImage, stair.x, stair.y, stair.width, stair.height);
    }
  });
}

function handleCollision() {
  player.onGround = false;

  stairs.forEach(stair => {
    const playerBottom = player.y + player.height;
    const isAboveStair = playerBottom <= stair.y + stair.height && playerBottom + player.speedY >= stair.y;
    const isOnStairHorizontally = player.x + player.width > stair.x && player.x < stair.x + stair.width;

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
    playerImage.src = '/src_stairdown/assets/stairsDown/test/die.png'
    clearInterval(countFn)
    cancelAnimationFrame(gameLoop);
    isGameOver.value = true;
    setTimeout(() => {
      
    }, 500);
  }
}

function update() {
  const ctx = gameCanvas.value.getContext('2d');
  ctx.clearRect(0, 0, gameCanvas.value.width, gameCanvas.value.height);

  drawBackground(ctx);

  // 更新樓梯位置
  stairs.forEach(stair => {
    stair.y -= stairSpeed;
    if (stair.y < -stairHeight) {
      stair.y = gameCanvas.value.height;
      stair.x = Math.random() * (gameCanvas.value.width - stairWidth);
    }
  });

  spikeStairs.forEach(stair => {
    stair.y -= stairSpeed;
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

  drawPlayer(ctx);
  drawStairs(ctx);
  if (spikeTopImage.complete) {
    ctx.drawImage(spikeTopImage, 0, 0, gameCanvas.value.width, 100);
  }

  if (!isGameOver.value) {
    gameLoop = requestAnimationFrame(update);
  }
}

function handleKeydown(event) {
  if (event.key === 'ArrowLeft') {
    player.speedX = -5;
    roleGoLeftAnimation = setInterval(() => {
      if(playerImage.src === 'http://localhost:1303/src_stairdown/assets/stairsDown/test/cham_left1.png') {
        playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_left2.png'
      } else {
      }
    }, 500)
    playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_left1.png'
  } else if (event.key === 'ArrowRight') {
    player.speedX = 5;
    clearInterval(roleGoLeftAnimation)
    playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_right1.png'
  } else if (event.key === ' ') {
    if (player.onGround) {
      player.speedY = player.jumpPower;
      player.onGround = false;
      playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_normal.png'
    }
  }
}

function handleKeyup(event) {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    player.speedX = 0;
    clearInterval(roleGoLeftAnimation)
    playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_normal.png'
  }
}

function roleGoLeft() {
  clearInterval(roleGoRightAnimation)
  roleGoRightAnimation = null
  player.speedX = -5
  playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_left1.png'
  roleGoLeftAnimation = setInterval(() => {
    if(playerImage.src === 'http://localhost:1303/src_stairdown/assets/stairsDown/test/cham_left1.png') {
      playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_left2.png'
    } else {
      playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_left1.png'
    }

  }, 150)
}

function roleGoRight() {
  clearInterval(roleGoLeftAnimation)
  roleGoLeftAnimation = null
  player.speedX = 5
  playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_right1.png'
  roleGoRightAnimation = setInterval(() => {
    if(playerImage.src === 'http://localhost:1303/src_stairdown/assets/stairsDown/test/cham_right1.png') {
      playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_right2.png'
    } else {
      playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_right1.png'
    }

  }, 150)
}

function roleStop() {
  player.speedX = 0
  clearInterval(roleGoLeftAnimation)
  clearInterval(roleGoRightAnimation)
  roleGoLeftAnimation = null
  roleGoRightAnimation = null
  playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_normal.png'
}

function restartGame() {
  playerImage.src = '/src_stairdown/assets/stairsDown/test/cham_normal.png'
  count.value = 0
  player.x = 495;
  player.y = 300;
  player.speedX = 0;
  player.speedY = 5;
  isGameOver.value = false;
  countFn = setInterval(() => {
    count.value++
  }, 1000)
  createStairs();
  update();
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
    count.value++
  }, 1000)

  window.addEventListener('keydown', handleKeydown);
  window.addEventListener('keyup', handleKeyup);
});

</script>

<style lang="scss">
.count {
  height: 180px;
  font-size: 64px;
  display: flex;
  justify-content: end;
  align-items: center;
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
  background: linear-gradient(to bottom, #2DBDEF 0, #60C6EE 50%, #8BD2F0 100%);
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
button {
  padding: 10px 20px;
  font-size: 18px;
  background-color: white;
  border: none;
  cursor: pointer;
}
</style>
