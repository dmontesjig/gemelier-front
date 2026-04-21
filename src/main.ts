import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { createMemoryHistory, createRouter } from "vue-router";
import Dashboard from "./views/Dashboard.vue";
import AlDia from "./views/AlDia.vue";
import Comercio from "./views/Comercio.vue";

const routeList = [
  {
    path: "/",
    name: "dashboard",
    component: Dashboard,
  },
  {
    path: "/logrono-al-dia",
    name: "alDia",
    component: AlDia,
  },
  {
    path: "/comercio",
    name: "comercio",
    component: Comercio,
  },
];
const router = createRouter({
  routes: routeList,
  history: createMemoryHistory(),
});

createApp(App).use(router).mount("#app");
