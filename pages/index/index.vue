<template>
	<!-- 自定义导航栏：（首先需要在pagejson的globalStyle中添加"navigationStyle": "custom"去除默认导航）使用uni ui 的自定义导航栏 NavBar -->
	<uni-nav-bar title="导航栏组件使用"></uni-nav-bar>
	<!-- 使用button+获取用户信息 -->
	<button open-type="getUserInfo" @getuserinfo="getUserInfo" class="btn" size="mini">按钮-获取用户信息</button>
	<!-- 使用input -->
	<view>用户名</view>
	<input type="nickname" placeholder="请输入用户名" class="my-input" @input="handleInput" @focus="handleFocus" @blur="handleBlur" />
	<view>
		<view>地区选择器</view>
		<picker @change="handleChange" :range="arr" :value="index">
			<view>{{ arr[index] }}</view>
		</picker>
	</view>
	<view>
		<view>时间选择器</view>
		<picker @change="handleTime" mode="time" :value="time" start="09.01" end="21.01">
			<view>{{ time }}</view>
		</picker>
	</view>
	<view>
		<view>日期选择器</view>
		<picker mode="date" :value="date" :start="startDate" :end="endDate" @change="handleDateChange">
			<view>{{ date }}</view>
		</picker>
	</view>
	<!-- 路由（组件形式）跳转-在pages配置toolbar后则失效 -->
	<navigator url="/pages/my/my">
		<button>跳转到我的界面</button>
	</navigator>
	<!-- 父传子 -->
	<!-- 全局引入 (子传父)-->
	<counters title="第一个计数器" @total="total" />
	<!-- 局部引入 -->
	<counter title="第二个计数器" @total="total" />
	<!-- easycom引入方式 - 标题使用pinia状态管理-->
	<Counter title="第三个计数器" @total="total" />
	<!-- 子传父 -->
	<view>总数：{{ totalNum }}</view>
</template>

<script setup>
import { computed, ref } from 'vue'
import counter from '../../components/counter'
// 获取用户信息
const getUserInfo = (e) => {
	console.log(e)
}
// input
const handleInput = (e) => {
	console.log(e)
}
// 聚焦
const handleFocus = () => {
	console.log('handleFocus')
}
// 失焦
const handleBlur = () => {
	console.log('handleBlur')
}
// 地区选择器
const arr = ['中国', '美国', '巴西', '日本']
const index = ref(0)
const handleChange = (e) => {
	console.log(e)
	index.value = e.detail.value
}
// 时间选择器
const time = ref('12.01')
const handleTime = (e) => {
	time.value = e.detail.value
}
// 日期选择
const date = ref('')
const startDate = computed(() => {
	return getDate('start') //使用computed时间会自动跟着系统更新
})
const endDate = computed(() => {
	return getDate('end')
})
const handleDateChange = (e) => {
	date.value = e.detail.value
}
const getDate = (type) => {
	const date = new Date()
	let year = date.getFullYear()
	let month = date.getMonth() + 1
	let day = date.getDate()
	if (type === 'start') {
		year = year - 10 //年分可选前十年
	} else if (type === 'end') {
		year = year + 10 //年份可宣导后十年
	}
	month = month > 9 ? month : '0' + month
	day = day > 9 ? day : '0' + day
	return `${year}-${month}-${day}`
}
date.value = getDate() //初始化日期--系统当前日期
// 子传父
const totalNum = ref(0)
const total = (e) => {
	console.log(e)
	e.type === 'add' ? totalNum.value++ : totalNum.value--
}
</script>

<style lang="scss">
.btn {
	background-color: green;
	color: #fff;
}
.my-input {
	border: 2rpx solid #000;
	padding-left: 10rpx;
}
</style>
