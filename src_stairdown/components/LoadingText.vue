<template>
    <div class="animation-text">
        <div>Loading</div>
        <div class="dot">
            <div>.</div>
            <div>.</div>
            <div>.</div>
        </div>
    </div>
</template>
<style lang="scss" scoped>
.animation-text {
    display: flex;
    justify-content: center;
    font-size: 64px;
    line-height: 64px;
    letter-spacing: 5.12px;
    color: #FFFFFF;
    font-family: GenSenRounded;
    font-weight: 700;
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
            0%, 50%, 100% {
                transform: translateY(0);
            }
            25% {
                transform: translateY(-20px); // 往上移動的高度
            }
        }
    }
}
</style>