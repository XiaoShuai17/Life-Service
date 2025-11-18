<template>
	<view class="addnotice-container">

		<view class="notice-form">

			<u-row customStyle="margin-bottom: 10px">
				<u-col span="1">

				</u-col>
				<u-col span="10">
					<u--form labelPosition="left" ref="formCard" :model="card"  :errorType="errorType">
						<u-form-item prop="rechargeAmount" borderBottom ref="rechargeAmount">
							<u--input v-model="card.rechargeAmount" border="surround" placeholder="请输入话费充值金额"
								prefixIconStyle="font-size: 22px;color: #909399" :clearable="true"></u--input>
						</u-form-item>
						
						<u-form-item prop="rechargeMode" ref="rechargeMode">
							<u-radio-group v-model="card.rechargeMode" placement="row" @change="groupChange">
								<u-radio :customStyle="{marginBottom: '8px'}" v-for="(item, index) in radiolist1"
									:key="index" :label="item.name" :name="item.value" @change="">
								</u-radio>
							</u-radio-group>
						</u-form-item>
					</u--form>
				</u-col>

			</u-row>
			<u-row customStyle="margin-bottom: 10px">
				<u-col span="1">
				</u-col>
				<u-col span="10">
					<u-button type="primary" text="充值" @click="save"></u-button>
				</u-col>
				<u-col span="1">
				</u-col>
			</u-row>
		</view>
	</view>
</template>

<script>
	export default {

		data() {
			return {

				radiolist1: [{
						name: '微信',
						value: 1,
						disabled: false
					},
					{
						name: '支付宝',
						value: 2,
						disabled: false
					},
					{
						name: '银联',
						value: 3,
						disabled: false
					},

				],



				card: {
					rechargeAmount: 0,
					rechargeMode:0
					
				},


				errorType: 'border-bottom'
			};
		},
		methods: {
			groupChange(n) {
				console.log('groupChange', n);
			},

			save() {
				uni.request({
					url: 'https://www.gzzyue.com/prod-api/system/rechargeTable/api/addUserRecharge', //获取用户个人信息
					method: 'POST',
					header: {
						'Authorization': uni.getStorageSync("token")
					},
					data: this.card ,
					success: (res) => {
						console.log("res:", res)
						if (res.statusCode == 200) {
							if (res.data.code == 200) {
								uni.$u.toast('充值成功！')
								uni.navigateBack()
								uni.$emit('addCard', this.card)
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
			openCalender() {
				this.calenderShow = true
			},
			closeCalender() {
				this.calenderShow = false
			},
			getCalender(e) {
				console.log('e', e)
				this.notice.appointmentName = e[0]
				this.calenderShow = false
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 10px;
	}

	

	button {
		margin-top: 10px;
	}
</style>