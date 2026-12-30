<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import SVGTrophy from "../assets/SVGTrophy.vue";
import iconHome from "../assets/icon/home.svg";
import iconGift from "../assets/icon/gift.svg";
import ribbons from "../assets/ribbons.png";
import { postGetScoreboard } from "../api/apiApp";

const route = useRoute();
const router = useRouter();

const formattedCount = computed(() => {
  return route.query.score.toString().padStart(5, "0");
});

const allRank = ref([
  { playerID: "", score: 0, rank: 0, site: "", mark: false },
  { playerID: "", score: 0, rank: 0, site: "", mark: false },
  { playerID: "", score: 0, rank: 0, site: "", mark: false },
]);

const playerScore = ref({
  rank: 100,
  playerID: "",
  score: "",
});

const cardAnimationOpening = ref(false);
const normalList = ref([]);

const apiPostGetScoreboard = async (params) => {
  try {
    const response = await postGetScoreboard(params);
    allRank.value = response.data;
    console.log(allRank.value);
    response.data.forEach((e) => {
      if (e.mark) {
        playerScore.value = e;
      }
    });
    while (allRank.value.length < 3) {
      allRank.value = [
        ...allRank.value,
        {
          playerID: "",
          score: 0,
          rank: 0,
          site: "",
          mark: false,
        },
      ];
    }
    normalList.value = allRank.value.slice(3);
    console.log(normalList.value);
    
    if (normalList.value.length < 7) {
      for (let i = 0; i <= 9 - allRank.value.length; i++) {
        normalList.value = [
          ...normalList.value,
          {
            playerID: "",
            score: 0,
          },
        ];
      }
    } else {
      normalList.value = normalList.value.slice(normalList.value.length - 7);
    }
  } catch (err) {
    console.error(err);
  }
};

function clickHome() {
  router.push("/");
}

function clickShare() {
  router.push("/Share");
}

onMounted(() => {
  apiPostGetScoreboard(route.query);

  setTimeout(() => {
    cardAnimationOpening.value = true;
  }, 550);
});
</script>
<template>
  <div class="rank-list">
    <button class="btn-home" type="button" @click="clickHome">
      <img :src="iconHome" alt="" />
    </button>
    <img class="ribbons ribbons-l" :src="ribbons" alt="" />
    <img class="ribbons ribbons-r" :src="ribbons" alt="" />
    <div class="container">
      <div class="title">排行榜</div>
      <ul class="honor-wrapper">
        <li class="honor-items">
          <div
            class="card"
            :style="{ opacity: cardAnimationOpening ? '1' : '0',
              backgroundColor: allRank[1].mark ? '#01D9D8': '#FFFFFF'
             }"
          >
            <SVGTrophy color="#CBCCD0" />
            <div
              class="honor-name"
              :style="{ color: allRank[1].playerID ? '#16414F' : '#ACD2DF' }"
            >
              {{ allRank[1].playerID || "尚無人上榜" }}
            </div>
            <div class="honor-score" :style="{ color: allRank[1].mark ? '#FFFFFF': '#ffa323'}">{{ allRank[1].score || "-" }}</div>
          </div>
          <div class="stage no2">
            <div class="platform"></div>
            <div class="support">2</div>
          </div>
        </li>
        <li class="honor-items">
          <div
            class="card"
            :style="{ opacity: cardAnimationOpening ? '1' : '0',
              backgroundColor: allRank[0].mark ? '#01D9D8': '#FFFFFF'
             }"
          >
            <SVGTrophy color="#F9C710" />
            <div
              class="honor-name"
              :style="{ color: allRank[0].playerID ? '#16414F' : '#ACD2DF' }"
            >
              {{ allRank[0].playerID || "尚無人上榜" }}
            </div>
            <div class="honor-score" :style="{ color: allRank[0].mark ? '#FFFFFF': '#ffa323'}">{{ allRank[0].score || "-" }}</div>
          </div>
          <div class="stage no1">
            <div class="platform"></div>
            <div class="support">1</div>
          </div>
        </li>
        <li class="honor-items">
          <div
            class="card"
            :style="{ opacity: cardAnimationOpening ? '1' : '0',
              backgroundColor: allRank[2].mark ? '#01D9D8': '#FFFFFF'
             }"
          >
            <SVGTrophy color="#F89F1D" />
            <div
              class="honor-name"
              :style="{ color: allRank[2].playerID ? '#16414F' : '#ACD2DF' }"
            >
              {{ allRank[2].playerID || "尚無人上榜" }}
            </div>
            <div class="honor-score" :style="{ color: allRank[2].mark ? '#FFFFFF': '#ffa323'}">{{ allRank[2].score || "-" }}</div>
          </div>
          <div class="stage no3">
            <div class="platform"></div>
            <div class="support">3</div>
          </div>
        </li>
      </ul>
      <ul class="list">
        <li
          class="list-item"
          :class="{
            animationRankLeftIn: !list.mark,
            animationRankLargeIn: list.mark,
          }"
          :style="{
            animationDelay: `${0.85 + index * 0.1}s`,
            backgroundColor: list.mark ? '#01D9D8' : '#FFFFFF',
          }"
          v-for="(list, index) in normalList"
        >
          <div class="item-rank">{{ list.rank }}</div>
          <div
            class="item-name"
            :style="{ color: list.playerID ? '#16414f' : '#ACD2DF' }"
          >
            {{ list.playerID || "尚無人上榜" }}
          </div>
          <div
            class="item-score"
            :style="{
              color: list.mark ? '#FFFFFF' : '#FFA323',
            }"
          >
            {{ list.score || "-" }}
          </div>
        </li>
        <li class="player-item">
          <div class="player-rank">
            {{ playerScore.rank <= 10 ? playerScore.rank : "-" }}
          </div>
          <div class="player-name">{{ playerScore.playerID }}</div>
          <div class="player-score">{{ formattedCount }}</div>
        </li>
      </ul>
      <div class="footer">
        <button class="warn-btn" type="button" @click="clickShare">
          <img :src="iconGift" alt="" />
          <div>拿好禮</div>
        </button>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.rank-list {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100vh;
  background: linear-gradient(180deg, #54ccf7 0%, #6454f7 100%);
  background-repeat: no-repeat;
  &::before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100vh;
    background-image: url(../assets/bgRank.png);
    opacity: 0.2;
  }
  .btn-home {
    position: absolute;
    z-index: 9999;
    top: 24px;
    left: 24px;
  }
  .ribbons {
    position: absolute;
    &.ribbons-l {
      rotate: -2.99deg;
      animation: leftIn 1s forwards linear;
    }
    &.ribbons-r {
      rotate: 2.99deg;
      transform: scaleX(-1);
      animation: rightIn 1s forwards linear;
    }
    @keyframes rightIn {
      0% {
        right: -100%;
      }
      80% {
        right: -34%;
      }
      100% {
        right: -36%;
      }
    }
    @keyframes leftIn {
      0% {
        left: -100%;
      }
      80% {
        left: -34%;
      }
      100% {
        left: -36%;
      }
    }
  }
  .container {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100vh;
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
      margin-top: 48px;
    }
    .honor-wrapper {
      margin-top: 80px;
      width: 840px;
      height: 506px;
      min-height: 468px;
      display: flex;
      justify-content: space-between;
      .honor-items {
        width: calc(100% / 3);
        display: flex;
        flex-direction: column;
        justify-content: end;
        align-items: center;

        .card {
          width: 179px;
          height: 308px;
          border: 2px solid #16414f;
          border-radius: 12px;
          background-color: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-top: 26px;
          padding-right: 28px;
          padding-left: 28px;
          margin-bottom: 24px;
          transition: opacity 0.3s;
          animation: animationFloat 5s infinite linear;
          @keyframes animationFloat {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-15px);
            }
          }
          .honor-name {
            font-family: GenSenRounded;
            font-weight: 500;
            font-size: 32px;
            letter-spacing: 3.2px;
            margin-top: 20px;
            height: 75px;
            display: flex;
            align-items: center;
          }
          .honor-score {
            font-family: GenSenRounded;
            font-weight: 700;
            font-size: 48px;
            letter-spacing: 4.8px;
            color: #ffa323;
            margin-top: 20px;
          }
        }
        .stage {
          width: 280px;
          .support {
            display: flex;
            justify-content: center;
            font-family: GenSenRounded;
            font-weight: 900;
            font-size: 36px;
            color: #ffffff;
            box-shadow: 2px 2px 4px 0px #8d5301cc;
            background: linear-gradient(180deg, #ffae00 0%, #ffd252 100%);
          }
          .platform {
            height: 30px;
            background-color: #ffd252;
          }
          &.no1 {
            .platform {
              clip-path: polygon(
                32px 0,
                calc(100% - 32px) 0,
                100% 100%,
                0 100%
              );
            }
            .support {
              padding-top: 20px;
              animation: animationGrowNo1 0.55s forwards;
              @keyframes animationGrowNo1 {
                0% {
                  height: 4px;
                }
                100% {
                  height: 94px;
                }
              }
            }
          }
          &.no2 {
            .platform {
              position: relative;
              z-index: -1;
              width: calc(100% + 40px);
              clip-path: polygon(
                40px 0,
                100% 0,
                calc(100% - 40px) 100%,
                0 100%
              );
            }
            .support {
              padding-top: 20px;
              animation: animationGrowNo2 0.35s forwards;
              @keyframes animationGrowNo2 {
                0% {
                  height: 4px;
                }
                100% {
                  height: 54px;
                }
              }
            }
          }
          &.no3 {
            .platform {
              position: relative;
              z-index: -1;
              width: calc(100% + 40px);
              margin-left: -40px;
              clip-path: polygon(
                0 0,
                calc(100% - 40px) 0,
                100% 100%,
                40px 100%
              );
            }
            .support {
              align-items: center;
              animation: animationGrowNo3 0.3s forwards;
              @keyframes animationGrowNo3 {
                0% {
                  height: 4px;
                }
                100% {
                  height: 64px;
                }
              }
            }
          }
        }
      }
    }
    .list {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 770px;
      height: 844px;
      border-radius: 64px;
      background-color: #ffffff99;
      box-shadow: 8px 8px 32px 0px #6459f7;
      margin-top: 38px;
      padding-top: 36px;
      padding-bottom: 36px;
      padding-right: 50px;
      padding-left: 50px;
      overflow: hidden;
      .list-item {
        width: 94%;
        height: 84px;
        border: 2px solid #16414f;
        border-radius: 48px;
        background-color: #ffffff;
        display: flex;
        justify-content: center;
        align-items: center;
        &.animationRankLeftIn {
          animation: rankLeftIn 0.5s forwards;
          transform: translateX(-150%);
        }
        &.animationRankLargeIn {
          opacity: 0;
          animation: rankLargeIn 0.8s forwards;
        }
        @keyframes rankLeftIn {
          0% {
            transform: translateX(-150%);
          }
          100% {
            transform: translateX(0);
          }
        }
        @keyframes rankLargeIn {
          0% {
            opacity: 0;
            transform: scale(0);
          }
          80% {
            opacity: 1;
            transform: scale(1.2);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        &:not(:last-of-type) {
          margin-bottom: 24px;
        }
        .item-rank {
          width: 80px;
          font-family: GenSenRounded;
          font-weight: 900;
          font-size: 40px;
          letter-spacing: 4px;
          color: #ffffff;
          text-shadow: -2px -2px 0 #16414f, 2px -2px 0 #16414f,
            -2px 2px 0 #16414f, 2px 2px 0 #16414f;
        }
        .item-name {
          width: calc(90% - 250px);
          font-family: GenSenRounded;
          font-weight: 500;
          font-size: 32px;
          letter-spacing: 3.2px;
        }
        .item-score {
          display: flex;
          justify-content: center;
          width: 190px;
          font-family: GenSenRounded;
          font-weight: 700;
          font-size: 48px;
          color: #ffa323;
          letter-spacing: 4.8px;
        }
      }
      .player-item {
        position: absolute;
        bottom: 0;
        width: 870px;
        height: 84px;
        padding-left: 70px;
        padding-right: 70px;
        background-color: #01d9d8;
        border-top: 2px solid #16414f;
        box-sizing: border-box;
        display: flex;
        justify-content: center;
        align-items: center;
        .player-rank {
          width: 80px;
          font-family: GenSenRounded;
          font-weight: 900;
          font-size: 40px;
          letter-spacing: 4px;
          color: #ffffff;
          text-shadow: -2px -2px 0 #16414f, 2px -2px 0 #16414f,
            -2px 2px 0 #16414f, 2px 2px 0 #16414f;
        }
        .player-name {
          width: calc(90% - 250px);
          font-family: GenSenRounded;
          font-weight: 500;
          font-size: 32px;
          letter-spacing: 3.2px;
          color: #16414f;
        }
        .player-score {
          display: flex;
          justify-content: center;
          width: 190px;
          font-family: GenSenRounded;
          font-weight: 700;
          font-size: 48px;
          color: #ffffff;
          letter-spacing: 4.8px;
        }
      }
    }
    .footer {
      margin-top: 24px;
      button {
        width: 500px;
        height: 112px;
        border-radius: 91px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-family: GenSenRounded;
        font-weight: 700;
        font-size: 64px;
        color: #ffffff;
        letter-spacing: 19.2px;
        img {
          margin-right: 20px;
        }
      }
    }
  }
}
</style>
