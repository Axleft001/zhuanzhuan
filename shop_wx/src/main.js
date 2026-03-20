import {
	createSSRApp
} from "vue";
// 引入 uView UI
import uView from './uni_modules/vk-uview-ui';
import App from "./App.vue";

export function createApp() {
	const app = createSSRApp(App);
	
	// 关键：使用 uView 插件
	app.use(uView);
	
	return {
		app,
	};
}