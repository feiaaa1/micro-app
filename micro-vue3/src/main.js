import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import {
	renderWithQiankun,
	qiankunWindow,
} from "vite-plugin-qiankun/dist/helper";

let app;

function render(props = {}) {
	const { container } = props;
	app = createApp(App);
	app.mount(container ? container.querySelector("#app") : "#app");
}

renderWithQiankun({
	mount(props) {
		console.log("micro-vue3 mount");
		render(props);
	},
	bootstrap() {
		console.log("mic");
	},
	unmount(props) {
		console.log("micro-vue3 unmount");
		if (app) {
			app.unmount();
		}
	},
});

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
	render();
}
