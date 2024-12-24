<script setup>
// 文字型 Dialog => 用於同意書底部需要與用戶互動
// mask 太大需要使用 overflow: hidden 修飾畫面
import closeIcon from "../assets/closeIcon.svg";
import tick from "../assets/icon/tick.svg";

const props = defineProps({
  header: String,
  infoList: Array,
  dialogImage: String,
  dialogStyle: Object,
  tipToggle: Boolean,
  toggleButton: Boolean,
});
const emit = defineEmits(["closeModal", "agreeButton"]);

function clickMask() {
  // 點擊到遮罩的訊息傳遞到父元件
  emit("closeModal");
}

function agreeButton() {
    emit("agreeButton")
}
</script>

<template>
  <div class="modal" :style="{ paddingTop: dialogStyle?.marginTop }">
    <div
      class="mask"
      @click="clickMask"
      :style="{ marginTop: '-' + dialogStyle?.marginTop }"
    ></div>
    <div class="modal-content" :style="{ width: dialogStyle?.dialogWidth }">
      <div class="header">{{ header }}</div>
      <div class="info-wrapper">
        <ul class="info-content">
          <!-- todo: 修改臨時修正的靜態同意書 -->
          <li>感謝您使用「iFG遠雄廣場」拍貼機。在您使用本拍貼機服務前，請詳細閱讀並同意以下個人資料使用同意書。</li>
          <li><h2 style="font-size: 42px;">蒐集個人資料告知事項</h2>「聚典股份有限公司」（以下簡稱聚典資訊）因協助「遠雄流通事業股份有限公司」（以下簡稱本公司）建置「智能辨識促銷系統拍貼機功能」（以下簡稱拍貼機），為遵守個人資料保護法規定，在您提供個人資料予聚典資訊與本公司前，依法告知下列事項：</li>
          <li>一、聚典資訊將依據個人資料保護法及相關法令，蒐集您的個人資料（包括但不限於電子郵件地址），並提供給本公司用於拍貼機之運作及再行銷活動，本公司將於蒐集目的存續期間內合理使用您的個人資料。</li>
          <li>二、除蒐集目的涉及國際業務或活動外，您的個人資料僅於中華民國領域內利用。</li>
          <li>三、本公司將於原蒐集之特定目的以外之顧客服務與支援、市場分析與行銷推廣，合理利用您的個人資料。</li>
          <li>四、聚典資訊及本公司將依個人資料保護法及相關法令，保護您的個人資料安全，避免未經授權的存取、披露、使用、修改或毀損。</li>
          <li>五、您可依《個人資料保護法》第3條規定，就您的個人資料向聚典資訊及本公司行使以下權利： 
            <div>&nbsp&nbsp&nbsp&nbsp1. 查詢或請求閱覽。</div>
            <div>&nbsp&nbsp&nbsp&nbsp2. 請求製給複製本。</div>
            <div>&nbsp&nbsp&nbsp&nbsp3. 請求補充或更正。</div>
            <div>&nbsp&nbsp&nbsp&nbsp4. 請求停止蒐集、處理及利用。</div>
            <div>&nbsp&nbsp&nbsp&nbsp5. 請求刪除。</div>
          </li>
          <li>六、您可自由選擇是否提供個人資料，若您拒絕提供必要的個人資料，可能導致無法使用拍貼機服務或接收相關行銷資訊。</li>
          <li>七、本同意書如有未盡事宜，將依個人資料保護法或其他相關法規之規定辦理。</li>
          <li><h2 style="font-size: 42px;">個人資料之同意提供</h2></li>
          <li>一、本人已充分知悉上述告知事項。</li>
          <li>二、本人同意貴公司與聚典資訊蒐集、處理、利用本人之個人資料</li>
          <div class="consent-wrapper">
            <button type="button" @click="agreeButton">
              <img :src="tick" alt="" v-if="toggleButton" />
            </button>
            <div>我同意</div>
            <span class="T1-color">個人資料提供同意書</span
            >
          </div>
        </ul>
      </div>
      <button class="close-dialog_btn" @click="clickMask">
        <img :src="closeIcon" alt="" />
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.modal {
  --T1-color: #002BFF;
  --T2-color: #393334;
  --T3-color: #ffffff;
  --T4-color: #01D9D8;
  --T5-color: #f2f2f2;
  --T6-color: #33c2d7;
  position: absolute;
  z-index: 9999;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  .modal-content {
    position: absolute;
    top: calc(607px / 2);
    width: 905px;
    height: 1313px;
    border-radius: 10px 10px 0 0;
    background: linear-gradient(
      to bottom,
      var(--T4-color) 0,
      var(--T4-color) 20px,
      var(--T3-color) 20px,
      var(--T3-color) 100%
    );

    .header {
      font-size: 48px;
      font-family: GenSenRounded;
      font-weight: 700;
      color: var(--T2-color);
      width: 100%;
      display: flex;
      justify-content: center;
      margin-top: 40px;
      margin-bottom: 40px;
    }
    .info-wrapper {
      width: 100%;
      height: 1096px;
      font-family: GenSenRounded;
      font-weight: 400;
      font-size: 32px;
      color: var(--T2-color);
      display: flex;
      justify-content: center;
      .info-content {
        width: 700px;
        padding-right: 30px;
        padding-left: 30px;
        overflow-y: scroll;
        li {
          margin-top: 45px;
          margin-bottom: 30px;
          &:first-of-type {
            margin-top: 0;
          }
        }
        .consent-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 36px;
          line-height: 36px;
          font-family: GenSenRounded;
          padding-top: 30px;
          border-top: 1px solid #C4C4C4;

          button {
            width: 22px;
            height: 22px;
            background-color: transparent;
            margin-right: 10px;
            display: flex;
            justify-content: center;
            border: 2.5px solid #333333;

            img {
              background-color: var(--T4-color);
              width: 18px;
              height: 18px;
            }
          }
        }
      }
    }
    .close-dialog_btn {
      position: absolute;
      top: 650px;
      right: -40px;
      width: 80px;
      height: 80px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      background-color: var(--T3-color);
      border: none;
    }
  }
  .mask {
    position: absolute;
    width: 100%;
    min-height: 1920px;
    height: 100%;
    background-color: #00000066;
  }
}
.T1-color {
  color: var(--T1-color);
}
</style>
