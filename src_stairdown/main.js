import './demo/mockApi.js' // 展示模式才會生效，必須是第一個 import
import { createApp } from "vue";
import "./style.scss";
import App from "./App.vue";
import router from "./router";

const app = createApp(App);
app.use(router).mount("#app");
