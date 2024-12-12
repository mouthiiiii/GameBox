<script setup>
import { ref, onMounted } from 'vue';
import LoadingStairDown from '../components/LoadingStairDown.vue';
import LoadingText from '../components/LoadingText.vue';

const componentOpacity = ref(0)

onMounted(() => {
    setTimeout(() => {
        
        componentOpacity.value = 1
    }, 0);
})
</script>
<template>
    <div class="loading">
        <LoadingStairDown class="loading-stair-down" :style="{ opacity: componentOpacity }" />
        <LoadingText class="loading-text" :style="{ opacity: componentOpacity }" />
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
    .loading-stair-down {
        transition: opacity 0.5s; 
    }
    .loading-text {
        position: fixed;
        bottom: 20px;
        right: 50px;
        transition: opacity 0.5s; 
    }
}

</style>