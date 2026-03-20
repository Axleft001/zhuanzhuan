<template>
	<view class="u-p-t-40 u-p-r-60 u-p-b-30 u-p-l-60 logincontainer">
		<button class="avatarwrap" open-type="chooseAvatar" bind:onChooseavatar="onChooseAvatar">
			<image class="avatar" :src="avatarUrl" alt=""></image>
		</button>
		<u-form class="forms" :model="loginModel" ref="form1">
		<u-form-item left-icon="phone-fill" left-icon-style="font-size:24px;color:#ff7670;">
			<u-input placeholder="请输入电话" v-model="loginModel.phone" />
		</u-form-item>
		<u-form-item left-icon="account-fill" left-icon-style="font-size:24px;color:#ff7670;">
			<u-input placeholder="请输入用户" v-model="loginModel.username" />
		</u-form-item>
		<u-form-item left-icon="lock" left-icon-style="font-size:24px;color:#ff7670;">
			<u-input placeholder="请输入密码" v-model="loginModel.password" />
		</u-form-item>
		<u-form-item left-icon="lock" left-icon-style="font-size:24px;color:#ff7670;">
			<u-input placeholder="请输入确认密码" v-model="loginModel.passwordConfirm" />
		</u-form-item>
		<view class="passtext">
			已有账户，去登录
		</view>
		<u-button type="success" :custom-style="customStyle">注册</u-button>
		</u-form>
	</view>
</template>

<script setup>
	import {
		ref,
		reactive
	} from 'vue';
	//用户选择头像
	const onChooseAvatar = (e) => {}
	//默认头像
	const avatarUrl = ref("/static/user.jpg")
	//表单
	const loginModel= reactive({
	phone:'',
	username:'',
	password:'',
	passwordConfirm:''//确认密码
	})
	//注册按钮
	const customStyle=reactive({
	marginTop:'40px',
	color:'#FFF',
	width:'100%'
	})
</script>

<style lang="scss">
	.avatarwrap {
		border-radius: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
		height: 70px;
		width: 70px;
		padding: 0px;
	}

	.avatar {
		border-radius: 100%;
		height: 70px;
		width: 70px;
	}
	//已有账号，去登录
	.passtext{
	display:flex;
	justify-content:flex-end;
	color:#FF7670;
	margin-top:15px;
	}
</style>