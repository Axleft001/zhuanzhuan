<template>
	<view class="u-wrap u-p-l-20 u-p-r-20">
		<u-form :model="addModel" ref="form1">
			<!-- 类型：改用不同的写法 -->
			<u-form-item label="类型">
				<view class="radio-group">
					<view 
						v-for="(item, index) in list" 
						:key="index"
						class="radio-item"
						@click="selectType(item.name)"
					>
						<view 
							class="radio-circle" 
							:class="{ 'active': addModel.type === item.name }"
							:style="{ borderColor: addModel.type === item.name ? '#00cc33' : '#ddd' }"
						>
							<view 
								v-if="addModel.type === item.name" 
								class="radio-dot"
								:style="{ backgroundColor: '#00cc33' }"
							></view>
						</view>
						<text>{{ item.name }}</text> 
					</view>
				</view>
			</u-form-item>
			
			<u-form-item label="名称">
				<u-input placeholder="请输入名称" v-model="addModel.title" />
			</u-form-item>
			
			<u-form-item label="简介">
				<u-input placeholder="请输入简介" v-model="addModel.introduce" />
			</u-form-item>
			
			<u-form-item label="价格">
				<u-input placeholder="请输入价格" v-model="addModel.price" type="number" />
			</u-form-item>
			
			<u-form-item label="联系人">
				<u-input placeholder="请输入联系人" v-model="addModel.userName" />
			</u-form-item>
			
			<u-form-item label="联系电话">
				<u-input placeholder="请输入联系电话" v-model="addModel.phone" type="number" />
			</u-form-item>
			
			<u-form-item label="图片">
				<u-upload :action="action" :file-list="fileList" max-count="9"></u-upload>
			</u-form-item>
		</u-form>
		
		<u-button 
			:custom-style="customStyle"
			@click="submitForm"
			hover-class="none"
		>发布</u-button>
	</view>
</template>

<script setup>
	import { reactive, ref } from 'vue';
	
	// 表单数据
	const addModel = reactive({
		type: '闲置',  // 默认选中闲置
		title: '',
		introduce: '',
		price: '',
		userName: '',
		phone: '',
		image: ''
	})
	
	// 物品发布类型
	const list = [
		{ name: '闲置', disabled: false },
		{ name: '求购', disabled: false }
	]
	
	// 选择类型的方法
	const selectType = (type) => {
		addModel.type = type
		console.log('选中类型：', type)
	}
	
	// 图片上传
	const action = ref('https://example.com/upload') // 替换成你的上传地址
	const fileList = ref([])
	
	// 发布按钮样式
	const customStyle = reactive({
		background: '#00cc33',
		color: '#fff',
		marginTop: '30px',
		width: '100%',
		borderRadius: '8px',
		height: '44px'
	})
	
	// 提交表单
	const submitForm = () => {
		console.log('提交的数据：', addModel)
		// 这里添加提交逻辑
	}
</script>

<style scoped>
.u-wrap {
	background-color: #f5f5f5;
	min-height: 100vh;
	padding: 20rpx;
}

.radio-group {
	display: flex;
	flex-direction: row;
	align-items: center;
}

.radio-item {
	display: flex;
	align-items: center;
	margin-right: 40rpx;
}

.radio-circle {
	width: 36rpx;
	height: 36rpx;
	border-radius: 50%;
	border: 2rpx solid #ddd;
	margin-right: 10rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.radio-dot {
	width: 20rpx;
	height: 20rpx;
	border-radius: 50%;
}

.radio-item text {
	font-size: 28rpx;
	color: #333;
}
</style>