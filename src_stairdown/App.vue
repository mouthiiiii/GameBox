<script setup>
</script>
<template>
    <router-view />
    <div class="footer">小貓咪下樓梯｜作品展示版</div>
</template>
<style lang="scss" scoped>
.footer {
    position: fixed;
    z-index: 997;
    bottom: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 48px;
    font-size: 24px;
    background-color: #000000;
    color: #FFFFFF;
    font-family: GenSenRounded;
    font-weight: 400;
}
</style>