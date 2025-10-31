import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router";
import { registerMicroApps, start } from "qiankun";

createApp(App).use(router).mount("#app");

registerMicroApps([
	{
		name: "micro-vue3",
		entry: "//localhost:8081",
		container: "#micro-container",
		activeRule: "/micro-vue3",
	},
]);

start();
