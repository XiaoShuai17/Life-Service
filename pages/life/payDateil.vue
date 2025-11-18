<template>
	<view class="card-container">
		<view class="card-top">
			<u-text text="充值" align="center" @click="toCardAdd()"></u-text>
		</view>
		<view class="card-list">
			<view class="list-item" v-for="(item,index) in payList" :key="index" @click="toDetail(item.orderNumber)">
				<view class="item-left">
					<view class="left-top">
						<view class="left-top-left">
							时间：{{item.rechargeTime}}
						</view>
						<view class="left-top-right">
							类型：{{item.liveName}}
						</view>
					</view>
					<view class="left-bottom">
						账单号：{{item.billNo}}
					</view>
					<view class="left-bottom">
						缴费编号：{{item.paymentNo}}
					</view>
				</view>
				<view class="item-right">
					{{item.rechargeAmount}}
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
				payList: {},
			};
		},
		onLoad() {
			var _this = this;
			uni.$on('addCard', function(data) {
				_this.getPayList()
			});

			this.getPayList()
		},
		methods: {
			toCardAdd() {
				uni.navigateTo({
					url: '/pages/life/pay'
				})
			},
			toDetail(orderNumber) {
				uni.navigateTo({
					url: '/pages/life/payDateil?orderNumber=' + orderNumber
				})
			},
			getPayList() {
				uni.request({
					url: 'http://172.21.63.114:10001/prod-api/api/living/recharge/record/list?categoryId=', 
					method: 'GET',
					header: {
						'Authorization': uni.getStorageSync("token")
					},
					success: (res) => {
						console.log('payList:', res);
						if (res.statusCode == 200) {
							if (res.data.code == 200) {
								this.payList = res.data.rows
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
			}
		}
	}
</script>

<style lang="scss" scoped>
	.card-container {
		.card-top {
			padding: 15px;
			border: 1px solid lightseagreen;
			border-radius: 5px;
			margin: 5px;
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
						.left-top-right{
							margin-left: 50px;
						}
					}
				}

				.item-right {}
			}
		}
	}
</style>
