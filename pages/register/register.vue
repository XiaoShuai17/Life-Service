<template>
	<view class="register-container">
		<view class="register-bg">
		</view>
		
		<view class="register-card">
			<view class="register-title">
				<text class="title-text">注册</text>
				<text class="title-desc">创建您的生活服务账号</text>
			</view>

			<view class="register-form">
				<u--form ref="formRegister" :model="userInfo" :rules="rules" :errorType="errorType">
					<view class="form-item-wrapper">
						<u-form-item prop="userName" ref="userName" class="form-item">
							<u--input v-model="userInfo.userName" placeholder="请输入用户名" 
								border="surround" clearable prefixIcon="account" 
								prefixIconStyle="font-size: 22px;color: #3c9cff"
								class="input-style"></u--input>
						</u-form-item>
					</view>
					
					<view class="form-item-wrapper">
						<u-form-item prop="password" ref="password" class="form-item">
							<u--input v-model="userInfo.password" :password="true" clearable
								border="surround" prefixIcon="lock" 
								prefixIconStyle="font-size: 22px;color: #3c9cff"
								placeholder="请输入密码" class="input-style"></u--input>
						</u-form-item>
					</view>
					
					<view class="form-item-wrapper">
						<u-form-item prop="repassword" ref="repassword" class="form-item">
							<u--input v-model="userInfo.repassword" :password="true" clearable
								border="surround" prefixIcon="lock-open" 
								prefixIconStyle="font-size: 22px;color: #3c9cff"
								placeholder="请确认密码" class="input-style"></u--input>
						</u-form-item>
					</view>
					
					<view class="form-item-wrapper">
						<u-form-item prop="phonenumber" ref="phonenumber" class="form-item">
							<u--input v-model="userInfo.phonenumber" 
								border="surround" prefixIcon="phone" 
								prefixIconStyle="font-size: 22px;color: #3c9cff"
								placeholder="请输入手机号码" class="input-style"></u--input>
						</u-form-item>
					</view>
				</u--form>
				
				<view class="register-button-wrapper">
					<u-button type="primary" text="注册" @click="register" class="register-button" :customStyle="{borderRadius: '50rpx'}"></u-button>
				</view>
				
				<view class="login-link">
					<navigator url="/pages/login/login" open-type="redirect" class="login-text">已有账号？返回登录</navigator>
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
					password: ""
				},
				rules: {
					'username': {
						type: 'string',
						required: true, //必填
						message: '请填写用户名',
						trigger: ['blur', 'change']
					},
					'password': [{
							type: 'string',
							required: true, //必填
							message: '请填写密码',
							trigger: ['blur', 'change']
						},
						{
							min: 6,
							max: 8,
							message: '长度在6-8个字符之间',
							trigger: ['blur', 'change']
						},
					],
					'repassword': [{
							type: 'string',
							required: true, //必填
							message: '请填写密码',
							trigger: ['blur', 'change']
						},
						{
							min: 6,
							max: 8,
							message: '长度在6-8个字符之间',
							trigger: ['blur', 'change']
						},
						{
									// 自定义验证函数，见上说明
									validator: (rule, value, callback) => {
										return this.userInfo.password===value;
									},
									message: '两次输入的密码要一致',
									// 触发器可以同时用blur和change
									trigger: ['change','blur'],
								},
					],
					'phonenumber': [{
							type: 'string',
							required: true, //必填
							message: '请填写手机号',
							trigger: ['blur', 'change']
						},
						{
							min: 11,
							max: 11,
							message: '长度在11个字符',
							trigger: ['blur', 'change']
						},
					],
				},
				errorType: 'border-bottom'
			};
		},
		methods: {
			register() {
				console.log("register")
				this.$refs.formRegister.validate().then(res => {
					uni.request({
						url: 'https://www.gzzyue.com/prod-api/register', //登录真实接口地址。
						data: this.userInfo,
						method: "POST",
						success: (res) => {
							console.log('res:', res);
							if (res.statusCode == 200) {
								if (res.data.code == 200) {
									uni.$u.toast(res.data.msg)
									uni.reLaunch({
										url:'/pages/login/login'
									})
								} else if (res.data.code == 500) {
									uni.$u.toast(res.data.msg)
								} else {
									uni.$u.toast('系统服务异常,请联系管理员')
								}
							} else {
								uni.$u.toast('系统服务异常,请联系管理员')
							}
						},
						fail: (errors) => {
							console.log('errors:', errors);
							uni.$u.toast('系统服务异常,请联系管理员')
						}
					});
				}).catch(errors => {
					uni.$u.toast('校验失败')
				})

			}
		}
	}
</script>

<style lang="scss">
.register-container {
	width: 100%;
	height: 100vh;
	background-color: #f8f8f8;
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	
	.register-bg {
		width: 100%;
		height: 30vh;
		background: linear-gradient(to bottom, #3c9cff, #5cadff);
		border-bottom-left-radius: 40rpx;
		border-bottom-right-radius: 40rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		
		.register-logo {
			width: 160rpx;
			height: 160rpx;
		}
	}
	
	.register-card {
		width: 85%;
		background-color: #ffffff;
		border-radius: 20rpx;
		box-shadow: 0 10rpx 20rpx rgba(0, 0, 0, 0.05);
		padding: 40rpx;
		margin-top: -60rpx;
		z-index: 1;
		
		.register-title {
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
		
		.register-form {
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
			
			.register-button-wrapper {
				margin-top: 50rpx;
				margin-bottom: 30rpx;
				
				.register-button {
					height: 90rpx;
					font-size: 32rpx;
				}
			}
			
			.login-link {
				display: flex;
				justify-content: center;
				
				.login-text {
					font-size: 28rpx;
					color: #3c9cff;
				}
			}
		}
	}
}
</style>
