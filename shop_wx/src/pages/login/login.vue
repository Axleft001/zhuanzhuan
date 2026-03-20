<template>
	<view class="u-p-t-40 u-p-r-60 u-p-b-30 u-p-l-60 logincontainer">
		<!--头像-->
		<u-avatar size="140" src="/static/logo2.png" mode="circle"></u-avatar>
		<u-form class="forms" :model="loginModel" ref="form1">
			<u-form-item left-icon="account-fill" left-icon-style="font-size: 24px; color:#ff7670;">
				<u-input placeholder="请输入账户" v-model="loginModel.username" />
			</u-form-item>
			<u-form-item left-icon="lock" left-icon-style="font-size: 24px; color:#ff7670;">
				<u-input placeholder="请输入密码" v-model="loginModel.password" />
			</u-form-item>
			<view class="passtext">
				忘记密码
			</view>
		</u-form>
		<!-- 按钮容器 - 使用负边距抵消父容器的内边距 -->
		<view class="button-wrapper">
		<u-button :custom-style="customStyle1">登录</u-button>
		</view>
		<view class="button-wrapper">
		<u-button type="success" :custom-style="customStyle2">注册</u-button>
		</view>
	</view>
</template>

<script setup>
	import {
		reactive
	} from 'vue';
	//表单数据
	const loginModel = reactive({
		username: '',
		password: ''
	})
	//登录按钮
	const customStyle1 = reactive({
		marginTop: '40px',
		background: '#FF7670',
		color: '#FFF',
		width: '100%'
	})
	//注册按钮
	const customStyle2 = reactive({
		marginTop: '35px',
		color: '#FFF',
		width: '100%'
	})
</script>

<style lang="scss">
	.logincontainer {
		height: 100%;
		display: flex;
		align-items: center;
		flex-direction: column;

		//表单
		.forms {
			width: 100%;
			margin-top: 30px;
		}

		//忘记密码
		.passtext {
			display: flex;
			justify-content: flex-end;
			color: #ff7670;
			margin-top: 15px;
		}
	}
	// 新增：按钮包装器 - 用负边距抵消父容器的内边距
			.button-wrapper {
				width: calc(100% + 120px);  // 60px * 2 = 120px，抵消父容器的左右内边距
				margin-left: -60px;  // 向左移动抵消左内边距
				margin-right: -60px;  // 向右移动抵消右内边距
				padding: 0 60px;  // 重新添加内边距，保持内容对齐
				box-sizing: border-box;
				
				// 第一个按钮
				&:first-of-type {
					margin-top: 40px;
				}
				
				// 第二个按钮
				&:last-of-type {
					margin-top: 20px;
				}
			}
</style>