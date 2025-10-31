import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import qiankun from "vite-plugin-qiankun";

const microAppName = "micro-vue3";

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		vue(),
		qiankun(microAppName, {
			useDevMode: true,
		}),
	],
	server: {
		port: 8081,
		cors: true,
		headers: {
			"Access-Control-Allow-Origin": "*",
		},
	},
});
