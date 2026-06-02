import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
import counter from './components/counter.vue'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
	...App,
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import counter from './components/counter.vue'
import * as Pinia from 'pinia'
export function createApp() {
	const app = createSSRApp(App)
	app.use(Pinia.createPinia())
	//全局引入组件counter
	app.component('counters', counter)
	return {
		app,
		Pinia,
	}
}
// #endif
