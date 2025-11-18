<template>
	<view class="ithui-content">
		<view class="ithui-view">
			<view class="view-info">
				<view class="userinfo">
					<view class="flex">
						<u-avatar class="userinfo-headimg" size="60" src="https://cdn.uviewui.com/uview/album/1.jpg" shape="circle" show-level="true"></u-avatar>
						<view class="flex-one">
							<view class="flex-one-text">用户名：{{ user.userName }}</view>
							<view class="flex-one-text">手机号：18148958139</view>
						</view>
					</view>
				</view>
				<view class="box">
					<view class="tx">
						<view class="tx-grid">
							<view class="tx-grid-text">
								<view class="title">手机话费余额</view>
								<view class="money">
									<text>12510</text>
									<text class="money-b">元</text>
								</view>
							</view>
						</view>
					</view>
				<u-button class="button" type="success" text="充值" @click="navTo('/pages/life/pay')"></u-button>
				</view>
				<view class="card-list">
					<view class="list-item" v-for="(item,index) in cardList" :key="index" @click="toDetail(item.orderNumber)">
						<view class="item-left">
							<view class="left-top">
								<view class="left-top-left">
									时间：{{item.orderTime}}
								</view>
								<view class="left-top-right">
									支付方式：{{item.rechargeMode}}
								</view>
							</view>
							<view class="left-bottom">
								订单号：{{item.orderNumber}}
							</view>
						</view>
						<view class="item-right">
							{{item.rechargeAmount}}
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				user: {},
				cardList:{}
			}
		},
		onLoad() {
			var _this = this;
			uni.$on('addCard', function(data) {
				_this.getCardList()
			});
			
			this.getUserInfo()
			this.getCardList()
			
		},
		methods: {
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
			getCardList() {
				uni.request({
					url: 'https://www.gzzyue.com/prod-api/system/rechargeTable/list',
					method: 'GET',
					header: {
						'Authorization': uni.getStorageSync("token")
					},
					success: (res) => {
						console.log('pay:', res);
						if (res.statusCode == 200) {
							if (res.data.code == 200) {
								this.cardList = res.data.rows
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
		
			navTo(url) {
				uni.navigateTo({
					url
				});
			}
		},
	}
</script>

<style>
	page {
		background-color: #fff;
	}
</style>

<style lang="scss" scoped>
	::v-deep .u-modal__content {
		justify-content: flex-start;
	}

	.flex {
		display: flex;
		align-items: center;
		padding: 50rpx;
		position: relative;

		&-one {
			flex: 1;
			min-width: 0;
			font-size: 26rpx;
			color: #333;

			&-text {
				margin: 10rpx 0;
				color: #f5f5f5;
				font-weight: normal;
			}
		}
	}


	.ithui {
		&-content {
			.list-view {
				position: relative;
				width: 100%;
				overflow: hidden;
			}

			.list-item {
				width: 100%;
				padding: 30rpx 28rpx;
				box-sizing: border-box;
				background: #fff;
				display: flex;
				align-items: flex-start;
				justify-content: space-between;
				border-bottom: 1rpx solid #eaeef1;
			}

			.item-last::after {
				left: 0;
			}

			.content-box {
				display: flex;
				align-items: flex-start;
				justify-content: space-between;
			}

			.des-box {
				min-height: 80rpx;
				padding-left: 28rpx;
				box-sizing: border-box;
				vertical-align: top;
				color: #333;
				font-size: 28rpx;
				display: flex;
				flex-direction: column;
				justify-content: space-between;
			}

			.tit {
				font-size: 32rpx;
				max-width: 420rpx;
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
			}

			.source {
				margin: 12rpx 0;
			}

			.time {
				color: #888;
			}

			.money {
				font-size: 38rpx;
				font-weight: 500;
				color: #ff1e0f;
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
				padding-left: 20rpx;
			}

			.less {
				color: #4caf50 !important;
			}

			.tip {
				margin-top: 50rpx;
				display: flex;
				justify-content: center;
				align-content: center;
				font-size: 24rpx;
				color: #888;
			}

		}

		&-view {
			width: 100%;
			height: 100%;
			margin: 0 auto;
			display: flex;
			flex-direction: column;

			.view-info {
				width: 100%;
				height: 100%;
				flex: 1;
				overflow-y: auto;
				overflow-x: hidden;
				position: relative;
				padding-bottom: 116rpx;

				.userinfo {
					background: linear-gradient(to right, #46ca16, #b7e2b4);
					background-color: #ff8440;
					padding-bottom: 100rpx;


					.userinfo-headimg {
						width: 130rpx;
						height: 130rpx;
						border-radius: 100%;
						overflow: hidden;
						margin-right: 20rpx;
						border: 4rpx solid rgba(255, 255, 255, 0.3);
					}


					.arrow {
						position: relative;
						padding-right: 30rpx;

						span {
							font-size: 28rpx;
							color: white;
						}

						&:after {
							content: ' ';
							display: inline-block;
							height: 12rpx;
							width: 12rpx;
							border-width: 4rpx 4rpx 0 0;
							border-color: #848484;
							border-style: solid;
							transform: matrix(0.71, 0.71, -0.71, 0.71, 0, 0);
							position: relative;
							top: -4rpx;
							position: absolute;
							top: 50%;
							margin-top: -8rpx;
							right: 4rpx;
							border-radius: 2rpx;
						}
					}

					.arrow-one:after {
						border-color: white;
						margin-top: -6rpx;
					}
				}

				.box {
					width: 94%;
					background: white;
					border-radius: 10rpx;
					margin: -120rpx auto 20rpx;
					box-shadow: 0 6rpx 20rpx #e7e7e7;

					.tx {
						padding-top: 26rpx;
						overflow: hidden;
						display: flex;
						justify-content: space-between;
						align-content: center;

						&-grid {
							display: flex;
							box-sizing: border-box;

							&:first-child {
								margin-left: 40rpx;
							}

							&-comm-sign {
								display: block;
								border-radius: 40rpx 0 0 40rpx;
								font-size: 26rpx;
								padding: 16rpx 44rpx;
								background: linear-gradient(to right, #fef082, #ffc551);
								background-color: #fef082;
								color: #cf4400;
							}

							&-text {
								display: block;
								color: #333;
								font-size: 26rpx;
								white-space: nowrap;
								text-overflow: ellipsis;
								overflow: hidden;

								.title {
									font-size: 32rpx;
									font-weight: normal;
									color: #ff6423;
								}

								.money {
									font-size: 60rpx;
									color: #ff6423;
									letter-spacing: 2rpx;
									margin-bottom: 10rpx;

									&-b {
										font-size: 28rpx;
									}
								}
							}	
						}
					}
				}
			}
		}
		.card-list {
			font-size: 12px;
			padding: 15px;
			border: 1px solid lightseagreen;
			border-radius: 5px;
			margin: 5px;

			.list-item {
				display: flex;
				flex-direction: row;
				justify-content: space-between;
				border-bottom: 1px solid blueviolet;

				.item-left {
					.left-top {
						display: flex;
						flex-direction: row;


					}
				}

				.item-right {}
			}
		}
	}
</style>
