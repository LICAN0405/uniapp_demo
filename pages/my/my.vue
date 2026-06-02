<template>
	<uni-goods-nav :fill="true" :options="options" :buttonGroup="buttonGroup" @click="onClick" @buttonClick="buttonClick" />
</template>

<script setup>
import { reactive } from 'vue'
import UniGoodsNav from '@/uni_modules/uni-goods-nav/components/uni-goods-nav/uni-goods-nav.vue'
const options = reactive([
	{
		icon: 'headphones',
		text: '客服',
	},
	{
		icon: 'shop',
		text: '店铺',
		info: 2,
		infoBackgroundColor: '#007aff',
		infoColor: 'red',
	},
	{
		icon: 'cart',
		text: '购物车',
		info: 2,
	},
])
const buttonGroup = [
	{
		text: '加入购物车',
		backgroundColor: '#ff0000',
		color: '#fff',
	},
	{
		text: '立即购买',
		backgroundColor: '#ffa200',
		color: '#fff',
	},
]
const onClick = () => {}
const buttonClick = (e) => {
	console.log(e)
	options[2].info++
}
</script>

<style></style>
