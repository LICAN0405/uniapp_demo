<template>
	<view style="text-align: center">
		<!-- 使用状态管理的title -->
		<input type="text" :value="counterStore.title" @input="changeTitle" />
		<!-- 使用父组件传递过来的title -->
		{{ title }}
	</view>
	<view class="flex-box">
		<button @click="add">增加</button>
		<view>{{ counter }}</view>
		<button @click="dre">减少</button>
	</view>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue'
import { useCounterStore } from '@/store/index.js'
defineProps({
	title: String,
})
// 子传父
const emit = defineEmits(['total'])
const counter = ref(0)
const add = () => {
	counter.value++
	emit('total', {
		type: 'add',
		counter,
	})
}
const dre = () => {
	counter.value--
	emit('total', {
		type: 'dre',
		counter,
	})
}

// pinia状态管理
const counterStore = useCounterStore()
const changeTitle = (e) => {
	counterStore.changeTitle(e.detail.value)
}
</script>

<style>
.flex-box {
	display: flex;
}
</style>
