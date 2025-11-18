<template>
	<view class="login-container">
		<view class="login-bg">
		</view>
		
		<view class="login-card">
			<view class="login-title">
				<text class="title-text">登录</text>
				<text class="title-desc">欢迎使用生活服务平台</text>
			</view>

			<view class="login-form">
				<u--form :model="userInfo" :rules="rules" ref="uForm" :errorType="errorType">
					<view class="form-item-wrapper">
						<u-form-item prop="username" ref="username" class="form-item">
							<u--input v-model="userInfo.username" placeholder="请输入用户名" 
								border="surround" clearable prefixIcon="account" 
								prefixIconStyle="font-size: 22px;color: #3c9cff"
								class="input-style"></u--input>
						</u-form-item>
					</view>
					
					<view class="form-item-wrapper">
						<u-form-item prop="password" ref="password" class="form-item">
							<u--input v-model="userInfo.password" :password="pwdShow"
								border="surround" prefixIcon="lock" 
								prefixIconStyle="font-size: 22px;color: #3c9cff"
								placeholder="请输入密码" class="input-style"></u--input>
						</u-form-item>
					</view>
				</u--form>
				
				<view class="login-button-wrapper">
					<u-button type="primary" text="登录" @click="login" class="login-button" :customStyle="{borderRadius: '50rpx'}"></u-button>
				</view>
				
				<view class="register-link">
					<text class="register-text" @click="toRegister">没有账号？点击注册</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				pwdShow:true,
				userInfo: {
					username: '',
					password: ''
				},
				rules: {
					'username': {
						type: 'string',
						required: true,
						message: '请填写用户名',
						trigger: ['blur', 'change']
					},
					'password': [{
							type: 'string',
							required: true,
							message: '请填写密码',
							trigger: ['blur', 'change']
						},
						{
							min: 6,
							max: 8,
							message: '长度在6-8个字符之间',
							trigger: ['blur', 'change']
						},
					]
				},
				errorType: 'border-bottom'
			};
		},
		methods: {
			clearUserName(){
				console.log('aaaaa')
				this.userInfo.username = ''
			},
			toRegister() {
				console.log("toRegister")
				uni.navigateTo({
					url: "/pages/register/register"
				})
			},
			login() {
				console.log("login")
				this.$refs.uForm.validate().then(res => {
					uni.request({
						url: 'https://www.gzzyue.com/prod-api/login', //仅为示例，并非真实接口地址。
						data: this.userInfo,
						method: 'POST',
						success: (res) => {
							console.log('res:', res);
							if (res.statusCode == 200) {
								if (res.data.code == 200) {
									uni.setStorage({
									key: 'token',
									data: res.data.token,
									success() {
										console.log('存储成功')
										// 获取目标URL
										const targetUrl = uni.getStorageSync("targeUrl") || '/pages/index/index'
										console.log('登录成功，跳转到:', targetUrl)
										// 清除目标URL
										uni.removeStorageSync("targeUrl")
										// 跳转到目标页面
										uni.reLaunch({
											url: targetUrl
										})
									}
									})
								} else if (res.data.code == 500) {
									uni.$u.toast(res.data.msg)
								} else {
									uni.$u.toast('系统服务异常，请联系管理员！')
								}
							} else {
								uni.$u.toast('系统服务异常，请联系管理员！')
							}
						},
						fail: (errors) => {
							console.log('errors:', errors);
							uni.$u.toast('系统服务异常，请联系管理员！')
						}
					});
				}).catch(errors => {
					uni.$u.toast('效验失败')
				})
			}
		}
	}
</script>

<style lang="scss">
.login-container {
	width: 100%;
	height: 100vh;
	background-color: #f8f8f8;
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	
	.login-bg {
		width: 100%;
		height: 30vh;
		background: linear-gradient(to bottom, #3c9cff, #5cadff);
		border-bottom-left-radius: 40rpx;
		border-bottom-right-radius: 40rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		
		.login-logo {
			width: 160rpx;
			height: 160rpx;
		}
	}
	
	.login-card {
		width: 85%;
		background-color: #ffffff;
		border-radius: 20rpx;
		box-shadow: 0 10rpx 20rpx rgba(0, 0, 0, 0.05);
		padding: 40rpx;
		margin-top: -60rpx;
		z-index: 1;
		
		.login-title {
			display: flex;
			flex-direction: column;
			align-items: center;
			margin-bottom: 40rpx;
			
			.title-text {
				font-size: 48rpx;
				font-weight: bold;
				color: #333333;
				margin-bottom: 10rpx;
			}
			
			.title-desc {
				font-size: 28rpx;
				color: #999999;
			}
		}
		
		.login-form {
			width: 100%;
			
			.form-item-wrapper {
				margin-bottom: 30rpx;
				
				.form-item {
					margin-bottom: 0;
				}
				
				.input-style {
					border-radius: 50rpx;
				}
			}
			
			.login-button-wrapper {
				margin-top: 50rpx;
				margin-bottom: 30rpx;
				
				.login-button {
					height: 90rpx;
					font-size: 32rpx;
				}
			}
			
			.register-link {
				display: flex;
				justify-content: center;
				
				.register-text {
					font-size: 28rpx;
					color: #3c9cff;
				}
			}
		}
	}
}
</style>