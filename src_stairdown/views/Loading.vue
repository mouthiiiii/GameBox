<script setup>
import LoadingStairDown from '../components/LoadingStairDown.vue';
import LoadingText from '../components/LoadingText.vue';
</script>
<template>
    <div class="loading">
        <LoadingStairDown />
        <LoadingText class="loading-text" />
    </div>
</template>
<style lang="scss" scoped>
.loading {
    width: 100%;
    height: 100%;
    min-height: 100vh;
    background-color: #000000;
    display: flex;
    justify-content: center;
    align-items: center;   
    .loading-text {
        position: fixed;
        bottom: 20px;
        right: 50px;
    }
}

</style>