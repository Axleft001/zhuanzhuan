<template>
	<view class="u-wrap">
		<!--搜索框-->
		<u-search margin="20rpx 0rpx" show-action="true" action-text="搜索" animation="true"></u-search>
		<!--分类导航-->
		<view class="tab-strickt">
			<u-tabs active-color="#ff7670" name="cate_name" count="cate_count" :list="tabList" :is-scroll="true"
			v-model="current" @change="change"></u-tabs>
		</view>
		<view class="waterfall-container">
			<!-- 使用 uView 的瀑布流组件 -->
			<u-waterfall v-model="flowList" ref="uWaterfall">
				<!-- 左侧列 -->
				<template v-slot:left="{ leftList }">
					<view v-for="(item, index) in leftList" :key="index" class="demo-warter-left">
						<!-- 商品图片 -->
						<image :src="item.image" mode="widthFix" class="demo-image"></image>
						<!-- 商品标题 -->
						<view class="demo-title">{{ item.title }}</view>
						<!-- 商品标签（价格大于500显示精选标签） -->
						<view class="demo-tag" v-if="item.price > 500">
							<view class="demo-tag-owner">精选</view>
						</view>
						<!-- 商品价格 -->
						<view class="demo-price">¥ {{ item.price }}</view>
						<!-- 店铺名称 -->
						<view class="demo-shop">自营</view>
					</view>
				</template>
				
				<!-- 右侧列 -->
				<template v-slot:right="{ rightList }">
					<view v-for="(item, index) in rightList" :key="index" class="demo-warter-right">
						<!-- 商品图片 -->
						<image :src="item.image" mode="widthFix" class="demo-image"></image>
						<!-- 商品标题 -->
						<view class="demo-title">{{ item.title }}</view>
						<!-- 商品标签（价格大于500显示精选标签） -->
						<view class="demo-tag" v-if="item.price > 500">
							<view class="demo-tag-owner">精选</view>
						</view>
						<!-- 商品价格 -->
						<view class="demo-price">¥ {{ item.price }}</view>
						<!-- 店铺名称 -->
						<view class="demo-shop">官方旗舰店</view>
					</view>
				</template>
			</u-waterfall>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	//分类
	const tabList = ref([{
		cate_name: '全部'
	}, {
		cate_name: '手机'
	}, {
		cate_name: '电脑'
	}, {
		cate_name: '衣服'
	}, {
		cate_name: '鞋子'
	}, {
		cate_name: '图书'
	}, {
		cate_name: '时尚'
	}, {
		cate_name: '手作'
	}])
	//默认选择第一个分类
	const current = ref(0)
	//瀑布流
	const flowList = ref([{
			price: 75,
			title: '手机',
			image: '/static/11.jpg',
		},
		{
			price: 385,
			title: '笔记本',
			image: '/static/22.jpg',
		},
		{
			price: 784,
			title: '耳机',
			image: '/static/33.jpg',
		},
		{
			price: 7891,
			title: '手表',
			image: '/static/44.jpg',
		},
		{
			price: 2341,
			title: '养生壶',
			image: '/static/66.jpg',
		},
		{
			price: 2342,
			title: '手表',
			image: '/static/55.jpg',
		},
		{
			price: 2341,
			title: '手机',
			image: '/static/11.jpg',
		},
		{
			price: 2342,
			title: '电脑',
			image: '/static/22.jpg',
		},
	])
</script>

<style>
	/*搜索框--向下滑动页面时，将其固定在最上方*/
	.tab-strickt {
		position: sticky;
		z-index: 99;
		top: 0;
		left: 0;
		display: flex;
		align-items: center;
		background-color: #f2f2f2;
	}
	/*瀑布流*/
	.demo-warter-left {
		border-radius: 8px;
		margin: 5px 5px 5px 5px;
		background-color: #ffffff;
		padding: 8px;
		position: relative;
	}

	.demo-warter-right {
		border-radius: 8px;
		margin: 5px 5px 5px Opx;
		background-color: #ffffff;
		padding: 8px;
		position: relative;
	}

	.u-close {
		position: absolute;
		top: 32rpx;
		right: 32rpx;
	}

	.demo-image {
		width: 100%;
		border-radius: 4px;
	}

	.demo-title {
		font-size: 30rpx;
		margin-top: 5px;
		color: $u-main-color;
	}

	.demo-tag {
		display: flex;
		margin-top: 5px;
	}

	.demo-tag-owner {
		background-color: $u-type-error;
		color: #FFFFFF;
		display: flex;
		align-items: center;
		padding: 4rpx 14rpx;
		border-radius: 50rpx;
		font-size: 20rpx;
		line-height: 1;
	}

	.demo-tag-text {
		border: 1px solid $u-type-primary;
		color: $u-type-primary;
		margin-left: 10px;
		border-radius: 50rpx;
		line-height: 1;
		padding: 4rpx 14rpx;
		display: flex;
		align-items: center;
		border-radius: 50rpx;
		font-size: 20rpx;
	}

	.demo-price {
		font-size: 30rpx;
		color: $u-type-error;
		margin-top: 5px;
	}

	.demo-shop {
		font-size: 22rpx;
		color: $u-tips-color;
		margin-top: 5px;
	}
</style>