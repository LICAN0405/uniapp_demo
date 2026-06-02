import { defineStore } from 'pinia'
// 第一个参数接收的当前对应的一个名字，第二个是option属性
export const useCounterStore = defineStore('couter', {
	//（全局有固定属性state）
	state: () => {
		// return里面就是counter这个store里面定义的初始数据
		return {
			title: '计数器',
		}
	},
	// 方法
	actions: {
		changeTitle(title) {
			this.title = title
		},
	},
})
