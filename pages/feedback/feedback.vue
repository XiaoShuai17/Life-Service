<template>
	<view class="feedback-container">
		<u-loading-page :loading="loadingData"></u-loading-page>
		
		<!-- 自定义美化的添加反馈弹窗 -->
		<view class="custom-modal" v-if="showFeedback">
			<view class="modal-mask" @click="closefeedback"></view>
			<view class="modal-content">
				<view class="modal-header">
					<text class="modal-title">添加意见反馈</text>
					<view class="modal-close" @click="closefeedback">
						<u-icon name="close" color="#999" size="28"></u-icon>
					</view>
				</view>
				
				<view class="modal-body">
					<u--form labelPosition="top" ref="formFeedback" :model="feedback" 
						:errorType="errorType" labelWidth="100%">
						<view class="form-item-wrapper">
							<text class="form-label">反馈标题</text>
							<u--input v-model="feedback.feedbackTitle" 
								placeholder="请输入标题" 
								border="surround"
								prefixIcon="file-text"
								prefixIconStyle="font-size: 22px;color: #3c9cff"
								class="custom-input">
							</u--input>
						</view>
						
						<view class="form-item-wrapper">
							<text class="form-label">反馈内容</text>
							<u--textarea v-model="feedback.feedbackDetails" 
								placeholder="请输入详细的反馈内容" 
								border="surround"
								count
								maxlength="200"
								height="150"
								class="custom-textarea">
							</u--textarea>
						</view>
					</u--form>
				</view>
				
				<view class="modal-footer">
					<u-button text="取消" plain hairline @click="closefeedback" class="modal-btn cancel-btn"></u-button>
					<u-button text="保存" type="primary" @click="saveFeedback" class="modal-btn confirm-btn"></u-button>
				</view>
			</view>
		</view>
		
		<!-- 导航栏 -->
		<u-navbar title="意见反馈列表" :autoBack="true" bgColor="#4CAF50" titleStyle="color: white; font-weight: bold;"
			rightIcon="plus-circle" rightIconColor="#ffffff" leftIconColor="#ffffff" leftText="返回" leftStyle="color: white;"
			@rightClick="addFeedback">
		</u-navbar>
		
		<!-- 反馈列表 -->
		<view class="feedback-list">
			<view class="feedback-item" v-for="(item, index) in indexList" :key="index">
				<view class="feedback-header">
					<view class="feedback-title">
						<text class="title-text">{{ item.feedbackTitle }}</text>
						<text class="feedback-id">{{ index + 1 }}</text>
					</view>
					<text class="feedback-user">{{ item.userId }}</text>
				</view>
				<view class="feedback-content">
					<text>{{ item.feedbackDetails }}</text>
				</view>
			</view>
			
			<!-- 空状态提示 -->
			<view class="empty-state" v-if="indexList.length === 0 && !loadingData">
				<u-empty mode="data" icon="http://cdn.uviewui.com/uview/empty/data.png">
					<u-button slot="bottom" type="primary" text="添加反馈" @click="addFeedback" :customStyle="{marginTop: '20rpx'}"></u-button>
				</u-empty>
			</view>
		</view>
		
		<!-- 悬浮添加按钮 -->
		<view class="fab-button" @click="addFeedback">
			<u-icon name="plus" color="#ffffff" size="28"></u-icon>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				showFeedback: false,
				errorType: 'message',
				feedback: {
					feedbackTitle: '',
					feedbackDetails: ''
				},
				indexList: [],
				loadingData: false,
				rules: {
					feedbackTitle: {
						type: 'string',
						required: true,
						message: '请输入反馈标题',
						trigger: ['blur', 'change']
					},
					feedbackDetails: {
						type: 'string',
						required: true,
						message: '请输入反馈内容',
						trigger: ['blur', 'change']
					}
				}
			}
		},
		onLoad() {
			this.getFeedbackData()
		},
		methods: {
			// 关闭反馈弹窗
			closefeedback() {
				this.showFeedback = false
				// 重置表单
				this.feedback = {
					feedbackTitle: '',
					feedbackDetails: ''
				}
			},
			
			// 打开添加反馈弹窗
			addFeedback() {
				this.showFeedback = true
			},
			
			// 保存反馈
			saveFeedback() {
				// 表单验证
				this.$refs.formFeedback.validate().then(valid => {
					if (valid) {
						// 显示加载中
						uni.showLoading({
							title: '提交中...'
						})
						
						// 模拟提交成功
						setTimeout(() => {
							// 关闭加载
							uni.hideLoading()
							
							// 添加到本地列表（实际应用中应该是通过API添加后再刷新列表）
							const newFeedback = {
								feedbackTitle: this.feedback.feedbackTitle,
								feedbackDetails: this.feedback.feedbackDetails,
								userId: '当前用户'
							}
							
							this.indexList.unshift(newFeedback)
							
							// 提示成功
							uni.$u.toast('反馈提交成功')
							
							// 关闭弹窗
							this.closefeedback()
						}, 1000)
					}
				}).catch(errors => {
					console.log('表单验证失败', errors)
				})
			},
			
			// 获取反馈数据
			getFeedbackData() {
				this.loadingData = true
				uni.request({
					url: 'https://www.gzzyue.com/prod-api/system/management/Apilist', 
					method: 'GET',
					header: {
						'Authorization': uni.getStorageSync("token")
					},
					success: (res) => {
						console.log("res:", res)
						if (res.statusCode == 200) {
							if (res.data.code == 200) {
								this.indexList = res.data.rows
								this.loadingData = false
								
							} else if (res.data.code == 500) {
								uni.$u.toast(res.data.msg)
								this.loadingData = false
							} else {
								uni.$u.toast('系统服务异常,请联系管理员')
								this.loadingData = false
							}
						} else {
							uni.$u.toast('系统服务异常,请联系管理员')
							this.loadingData = false
						}
					},
					fail: (errors) => {
						console.log('errors:', errors);
						uni.$u.toast('系统服务异常,请联系管理员')
						this.loadingData = false
					}
				});
			},
			
			// 下拉刷新
			onPullDownRefresh() {
				this.getFeedbackData()
				setTimeout(() => {
					uni.stopPullDownRefresh()
				}, 1000)
			}
		},
	}
</script>

<style lang="scss">
.feedback-container {
	min-height: 100vh;
	background-color: #f8f8f8;
	padding-bottom: 120rpx;
	
	/* 反馈列表样式 */
	.feedback-list {
		padding: 30rpx;
		
		.feedback-item {
			background-color: #ffffff;
			border-radius: 16rpx;
			box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
			padding: 30rpx;
			margin-bottom: 30rpx;
			transition: transform 0.2s ease;
			
			&:active {
				transform: scale(0.98);
			}
			
			.feedback-header {
				display: flex;
				justify-content: space-between;
				align-items: center;
				margin-bottom: 20rpx;
				
				.feedback-title {
					display: flex;
					align-items: center;
					
					.title-text {
						font-size: 32rpx;
						font-weight: bold;
						color: #333333;
					}
					
					.feedback-id {
						margin-left: 16rpx;
						background-color: #4CAF50;
						color: #ffffff;
						font-size: 24rpx;
						padding: 4rpx 16rpx;
						border-radius: 20rpx;
					}
				}
				
				.feedback-user {
					font-size: 24rpx;
					color: #999999;
				}
			}
			
			.feedback-content {
				font-size: 28rpx;
				color: #666666;
				line-height: 1.5;
			}
		}
		
		.empty-state {
			padding: 100rpx 0;
		}
	}
	
	/* 自定义模态框样式 */
	.custom-modal {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 9999;
		
		.modal-mask {
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			bottom: 0;
			background-color: rgba(0, 0, 0, 0.5);
		}
		
		.modal-content {
			position: absolute;
			left: 50%;
			top: 50%;
			transform: translate(-50%, -50%);
			width: 85%;
			background-color: #ffffff;
			border-radius: 16rpx;
			overflow: hidden;
			box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.1);
			
			.modal-header {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 30rpx;
				border-bottom: 1rpx solid #f2f2f2;
				
				.modal-title {
					font-size: 36rpx;
					font-weight: bold;
					color: #333333;
				}
				
				.modal-close {
					padding: 10rpx;
				}
			}
			
			.modal-body {
				padding: 30rpx;
				
				.form-item-wrapper {
					margin-bottom: 30rpx;
					
					.form-label {
						display: block;
						font-size: 28rpx;
						color: #333333;
						margin-bottom: 16rpx;
					}
					
					.custom-input, .custom-textarea {
						border-radius: 8rpx;
					}
				}
			}
			
			.modal-footer {
				display: flex;
				justify-content: flex-end;
				padding: 20rpx 30rpx 30rpx;
				
				.modal-btn {
					margin-left: 20rpx;
					width: 180rpx;
					height: 70rpx;
					border-radius: 8rpx;
				}
				
				.cancel-btn {
					border-color: #dddddd;
					color: #666666;
				}
				
				.confirm-btn {
					background-color: #4CAF50;
				}
			}
		}
	}
	
	/* 悬浮添加按钮 */
	.fab-button {
		position: fixed;
		right: 40rpx;
		bottom: 40rpx;
		width: 100rpx;
		height: 100rpx;
		border-radius: 50%;
		background-color: #4CAF50;
		box-shadow: 0 6rpx 16rpx rgba(76, 175, 80, 0.3);
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 99;
		transition: transform 0.2s ease, box-shadow 0.2s ease;
		
		&:active {
			transform: scale(0.9);
			box-shadow: 0 3rpx 8rpx rgba(76, 175, 80, 0.3);
		}
	}
}
</style>
