import {
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from "vue-router";

const router = createRouter({
  // 展示模式（GitHub Pages）用 hash 路由，避免子路徑與重新整理 404；正式環境不變
  history: import.meta.env.VITE_DEMO === 'true' ? createWebHashHistory() : createWebHistory(),
  scrollBehavior(to, from, savedPosition) {
    //進到頁面都會回到頂端
    return { top: 0, behavior: "smooth" };
  },
  routes: [
    {
      path: "/",
      name: "Home",
      component: () => import("../views/Home.vue"),
    },
    {
      path: "/Loading",
      name: "Loading",
      component: () => import("../views/Loading.vue"),
    },
    {
      path: "/StairsDown",
      name: "StairsDown",
      component: () => import("../views/StairsDown.vue"),
    },
    {
      path: "/SendEmail",
      name: "SendEmail",
      component: () => import("../views/SendEmail.vue"),
    },
    {
      path: "/RankList",
      name: "RankList",
      component: () => import("../views/RankList.vue"),
    },
    {
      path: "/Share",
      name: "Share",
      component: () => import("../views/Share.vue"),
    },
  ],
});

/* 前置守衛 */
router.beforeEach((to, from) => {
  // ...
  // 返回 false 以取消导航
  // return false
  return true;
});

export default router;
