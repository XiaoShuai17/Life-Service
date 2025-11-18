<template>
	<view class="usercenter-container">
		<u-modal :show="showUserInfo" :title="titleUserInfo" :content='contentUserInfo' :closeOnClickOverlay="true"
			@confirm="editUserInfo()" @close='closeUserInfo' confirmText="保存">
			<u--form labelPosition="left" ref="formUserInfo" :model="userInfo" :rules="rules" labelWidth="80"
				labelAlign="center" :errorType="errorType">
				<u-form-item prop="nickName" borderBottom ref="nickName">
					<u--input v-model="userInfo.nickName" border="none" placeholder="请输入昵称" prefixIcon="account"
						prefixIconStyle="font-size: 22px;color: #909399"></u--input>
				</u-form-item>
				<u-form-item prop="phonenumber" borderBottom ref="phonenumber">
					<u--input v-model="userInfo.phonenumber" border="none" placeholder="请输入手机号" prefixIcon="phone-fill"
						prefixIconStyle="font-size: 22px;color: #909399"></u--input>
				</u-form-item>
				<u-form-item prop="sex" borderBottom ref="sex">
					<u-radio-group v-model="userInfo.sex" placement="row">
						<u-radio label="男" :name="0" :value='0'>
						</u-radio>
						<u-radio label="女" :name="1" :value='1'>
						</u-radio>
					</u-radio-group>
				</u-form-item>
			</u--form>
		</u-modal>
	<u-modal :show="showUserPwd" :title="titleUserPwd" :closeOnClickOverlay="true" @confirm="editUserPwd()"
		@close='closeUserPwd' confirmText="保存">
		<u--form labelPosition="left" ref="formUserPwd" :model="userInfoPwd" :rules="rulesPwd" labelWidth="80"
			labelAlign="center" :errorType="errorType">
			<u-form-item prop="oldPassword" borderBottom ref="oldPassword">
				<u--input v-model="userInfoPwd.oldPassword" border="none" placeholder="请输入原密码"
					prefixIcon="lock-fill">
					></u--input>
			</u-form-item>
			<u-form-item prop="newPassword" borderBottom ref="newPassword">
				<u--input v-model="userInfoPwd.newPassword" border="none" placeholder="请输入新密码"
					prefixIcon="lock-fill"></u--input>
			</u-form-item>
			<u-form-item prop="rePassword" borderBottom ref="rePassword">
				<u--input v-model="userInfoPwd.rePassword" border="none" placeholder="请输再次输入新密码"
					prefixIcon="lock-fill"></u--input>
			</u-form-item>
	
		</u--form>
	</u-modal>
	
		<view class="usercenter-header">
			用户中心
		</view>	
		
		<view class="usercenter-info">
			<u-avatar size="60" src="https://cdn.uviewui.com/uview/album/1.jpg" shape="circle" show-level="true"></u-avatar>
			<view class="info-text">
				<view class="info-userName">
					用户名:<span> {{user.userName}}</span>
				</view>
				<view class="info-phoneNumber">
					电话:<span> {{user.phonenumber || '18148958139'}}</span>
				</view>
			</view>
		</view>
		
		<view class="uesercenter-notice">
			<u-notice-bar :text="text1" direction="column" mode="horizontal"></u-notice-bar>
		</view>
		
		<view class="usercenter-spand">
			<view class="phone-balance-card">
				<view class="card-header">
					<u-icon name="rmb-circle" color="#4CAF50" size="28"></u-icon>
					<text class="card-title">手机话费余额</text>
				</view>
				<view class="card-content">
					<view class="balance-amount">
						<u--text mode="price" :text="phoneBalance.balance || '0.00'" size="32" color="#4CAF50" bold></u--text>
					</view>
					<view class="phone-info">
						<text>{{phoneBalance.carrier || '未知运营商'}} | {{phoneBalance.phoneNumber || user.phonenumber}}</text>
					</view>
					<view class="update-time" v-if="phoneBalance.updateTime">
						<text>更新时间: {{phoneBalance.updateTime}}</text>
					</view>
				</view>
				<view class="card-footer">
					<u-button type="primary" text="刷新余额" size="mini" @click="getPhoneBalance" :loading="loadingBalance"></u-button>
				</view>
			</view>
		</view>
		
		<view class="uesercenter-user">
			<u-text text="更多功能" :bold="bold" size="25px" margin="0 0 10px 0" suffixIcon="arrow-rightward" iconStyle="font-size: 20px"></u-text>
			<u-cell-group>
				<u-cell title="修改个人信息" arrow-direction="right" @click="openUserInfoEdit" isLink>
					<u-icon slot="icon" name="search"></u-icon>
				</u-cell>
				<u-cell icon="setting-fill" title="修改用户密码" arrow-direction="right" @click="openUserPwdEdit" isLink></u-cell>
				<u-cell icon="list-dot" title="意见反馈列表" arrow-direction="right" isLink @click="toFeedBackList"></u-cell>
				<u-cell icon="info-circle" title="关于我们" arrow-direction="right" isLink @click="toabout"></u-cell>
			</u-cell-group>
		</view>
		<view class="logout">
			<u-button type="primary" text="退出登录" color="red" @click="logout"></u-button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				bold: true,
				text1: ["请勿将账号密码告知他人"],
				userInfo: {
					phonenumber: '',
					sex: 0,
				},
				user: {},
				showUserInfo: false,
				titleUserInfo: '修改个人信息',
				contentUserInfo: '修改的内容',
				errorType: 'border-bottom',
				// 手机话费余额相关数据
				phoneBalance: {
					balance: '0.00',
					carrier: '',
					phoneNumber: '',
					updateTime: ''
				},
				loadingBalance: false,
				rules: {
					'nickName': {
						type: 'string',
						required: true, //必填
						message: '请填写昵称',
						trigger: ['blur', 'change']
					},


					'phonenumber': [{
							type: 'string',
							required: true, //必填
							message: '请填写手机号',
							trigger: ['blur', 'change']
						},
						{
							min: 10,
							max: 11,
							message: '长度在11个字符',
							trigger: ['blur', 'change']
						},
					],
				},
				
				userInfoPwd: {
					newPassword: '',
					oldPassword: '',
					rePassword: '',
				},
				showUserPwd: false,
				titleUserPwd: '修改个人密码',

				rulesPwd: {
					'oldPassword': [{
							type: 'string',
							required: true, //必填
							message: '请填写原来的密码',
							trigger: ['blur', 'change']
						},
						{
							min: 6,
							max: 8,
							message: '长度在6-8个字符之间',
							trigger: ['blur', 'change']
						},
					],
					'newPassword': [{
							type: 'string',
							required: true, //必填
							message: '请填写新密码',
							trigger: ['blur', 'change']
						},
						{
							min: 6,
							max: 8,
							message: '长度在6-8个字符之间',
							trigger: ['blur', 'change']
						},
					],
					'rePassword': [{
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
					
								return this.userInfoPwd.newPassword === value;
							},
							message: '两次输入的密码要一致',
							// 触发器可以同时用blur和change
							trigger: ['change', 'blur'],
						}
					],
					}
				}
			},
			onLoad() { //第一次显示界面是执行，切换Tab不再执行
					this.getUserInfo()
					this.getPhoneBalance()
				},
				onShow() {},
				methods: {
					toFeedBackList(){
						uni.navigateTo({
							url:'/pages/feedback/feedback'
						})
					},
					toabout(){
						uni.navigateTo({
							url:'/pages/wo/about'
						})
					},
					editUserInfo() {
						this.$refs.formUserInfo.validate().then(res => {
							uni.request({
								url: 'https://www.gzzyue.com/prod-api/system/user/profile', //登录真实接口地址。
								data: this.userInfo,
								method: "PUT",
								header: {
									'Authorization': uni.getStorageSync("token")
								},
								success: (res) => {
									console.log('res:', res);
									if (res.statusCode == 200) {
										if (res.data.code == 200) {

											console.log('aaaaa', res)
											uni.$u.toast(res.data.msg)
											this.showUserInfo = false
											this.closeUserInfo()
											this.user.nickName = this.userInfo.nickName
											this.user.phonenumber = this.userInfo.phonenumber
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
					},
					
					editUserPwd() {                                         //修改密码
						this.$refs.formUserPwd.validate().then(res => {
							uni.request({
								url: 'https://www.gzzyue.com/prod-api/system/user/profile/updatePwd?oldPassword=' +
									this.userInfoPwd.oldPassword + '&newPassword=' + this.userInfoPwd
									.newPassword, //登录真实接口地址。
								method: "PUT",
								header: {
									'Authorization': uni.getStorageSync("token")
								},
								success: (res) => {
									console.log('res:', res);
									if (res.statusCode == 200) {
										if (res.data.code == 200) {
					
											console.log('aaaaa', res)
											uni.$u.toast(res.data.msg)
					
											this.closeUserPwd()
					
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
					
					},
					openUserInfoEdit() {
						this.showUserInfo = true 
					},
					closeUserInfo() {
						this.showUserInfo = false
					},
					openUserPwdEdit() {
						this.showUserPwd = true
					},
					closeUserPwd() {
						this.showUserPwd = false
					},
					claer() {
						this.user.userName = ""
						this.user.nickName = ""
						this.user.phonenumber = ""
					},
					logout() {
						this.claer()
						uni.removeStorage({
							key: 'token',
							success: function(res) {
								uni.$u.toast('退出登录成功！')
							}
						});
					},
					getUserInfo() {
						uni.request({
							url: 'https://www.gzzyue.com/prod-api/getInfo', //获取用户个人信息
							method: 'GET',
							header: {
								'Authorization': uni.getStorageSync("token")
							},
							success: (res) => {

								if (res.statusCode == 200) {
									if (res.data.code == 200) {
										this.user = res.data.user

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
					},
					
					// 获取手机话费余额
					getPhoneBalance() {
						this.loadingBalance = true;
						
						// 获取当前手机号
						const phoneNumber = this.user.phonenumber || '18148958139';
						// 默认运营商，可以根据实际情况修改
						const operator = '中国电信';
						
						// 格式化当前时间作为更新时间
						const now = new Date();
						const updateTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
						
						// 因为API接口有问题获取不到使用模拟数据显示话费余额
						setTimeout(() => {
							// 模拟数据
							this.phoneBalance = {
								balance: '128.50', // 模拟的话费余额
								carrier: operator,
								phoneNumber: phoneNumber,
								updateTime: updateTime
							};
							
							uni.$u.toast('话费余额已更新');
							this.loadingBalance = false;
						}, 500); // 添加短暂延迟模拟网络请求
					}
				}
		}
</script>

<style lang="scss" scoped>
	page {
		background-color: #f4f4f4;
	}
	.usercenter-container {
		.usercenter-header {
			position: fixed;
			width: 100%;
			top: 0px;
			background-color: #4CAF50; // 更改为Material Design绿色
			height: 45px;
			line-height: 40px;
			text-align: center;
			color: white; // 更改为白色文字
			font-size: 18px;
			font-weight: 600px;
			z-index: 999;
		}

		.usercenter-info {
			display: flex;
			flex-direction: row;
			height: 150px;
			background: linear-gradient(to bottom, #4CAF50, #A5D6A7); // 更改为Material Design绿色渐变
			padding: 10px;
			color: white; // 文字颜色改为白色

			.info-img {
				height: 90px;
			}

			.info-text {
				margin-left: 20px;

				.info-nickName {}

				.info-userName {
					margin-bottom: 20px;
				}

				.info-phoneNumber {}
			}
		}
		
		.usercenter-spand {
			margin-top: 10px;
			padding: 0 10px;
			
			.phone-balance-card {
				width: 100%;
				background-color: #ffffff;
				border-radius: 12px;
				box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
				overflow: hidden;
				
				.card-header {
					display: flex;
					align-items: center;
					padding: 16px;
					border-bottom: 1px solid #f0f0f0;
					
					.card-title {
						margin-left: 10px;
						font-size: 18px;
						font-weight: 500;
						color: #333;
					}
				}
				
				.card-content {
					padding: 16px;
					
					.balance-amount {
						text-align: center;
						margin-bottom: 16px;
					}
					
					.phone-info {
						text-align: center;
						color: #666;
						font-size: 14px;
						margin-bottom: 8px;
					}
					
					.update-time {
						text-align: center;
						color: #999;
						font-size: 12px;
					}
				}
				
				.card-footer {
					padding: 12px 16px;
					text-align: center;
					border-top: 1px solid #f0f0f0;
					
					/deep/ .u-button {
						background-color: #4CAF50 !important;
					}
				}
			}
		}

		.uesercenter-user{
			border-radius: 12px; // 更改为更圆润的圆角
			margin: 10px;
			background-color: #ffffff;
			padding: 16px;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); // 添加阴影效果
		}
		
		.logout {
			margin: 20px 50px 50px;
			
			/deep/ .u-button {
				border-radius: 8px; // 更圆润的按钮
			}
		}
	}
	
	// 修复用户信息模态框样式
	/deep/ .u-modal {
		.u-model__title {
			color: #4CAF50;
		}
		
		.u-model__footer__button {
			color: #4CAF50;
		}
	}
</style>