<template>
	<view class="addnotice-container">

		<view class="notice-form">

			<u-row customStyle="margin-bottom: 10px">
				<u-col span="1">

				</u-col>
				<u-col span="10">
					<u--form labelPosition="left" ref="formPay" :model="phone" :errorType="errorType">
						<u-form-item prop="phonenumber" borderBottom ref="phonenumber">
							<u--input v-model="phone.phonenumber" border="surround" placeholder="手机号"
								prefixIconStyle="font-size: 22px;color: #909399" :clearable="true"></u--input>
						</u-form-item>
						<u-form-item prop="rechargeAmount" borderBottom ref="rechargeAmount">
							<u--input v-model="phone.rechargeAmount" border="surround" placeholder="缴费金额"
								prefixIconStyle="font-size: 22px;color: #909399" :clearable="true"></u--input>
						</u-form-item>
						<u-form-item prop="paymentType" ref="paymentType">
							<u-radio-group v-model="phone.paymentType" placement="row" @change="groupChange">
								<u-radio :customStyle="{marginBottom: '8px'}" v-for="(item, index) in radiolist1"
									:key="index" :label="item.name" :name="item.value" @change="">
								</u-radio>
							</u-radio-group>
						</u-form-item>
						<u-form-item prop="type" ref="type">
							<u-radio-group v-model="phone.type" placement="row" @change="groupChange">
								<u-radio :customStyle="{marginBottom: '8px'}" v-for="(item, index) in radiolist"
									:key="index" :label="item.name" :name="item.value" @change="">
								</u-radio>
							</u-radio-group>
						</u-form-item>
					</u--form>
				</u-col>
				<u-col span="1">
					<view class="demo-layout bg-purple"></view>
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
				radiolist: [{
						name: '自由充值',
						value: 1,
						disabled: false
					}
				],
				radiolist1: [{
						name: '电子支付',
						value: 1,
						disabled: false
					}
				],

				phone: {},

				errorType: 'border-bottom'
			};
		},
		methods: {
			groupChange(n) {
				console.log('groupChange', n);
			},
			save() {
				uni.request({
					url: 'http://172.21.63.114:10001/prod-api/api/living/phone/recharge', 
					method: 'POST',
					header: {
						'Authorization': uni.getStorageSync("token")
					},
					data: this.phone ,
					success: (res) => {
						console.log("phone:", res)
						if (res.statusCode == 200) {
							if (res.data.code == 200) {
								uni.$u.toast('充值成功！')
								uni.navigateBack()
								uni.$emit('addphone', this.phone)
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
		padding: 20px;
	}

	

	button {
		margin-top: 20px;
	}
</style>
