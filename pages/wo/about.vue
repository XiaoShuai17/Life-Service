<template>
	<view class="u-page">
		<u-read-more ref="uReadMore" :showHeight="showHeight" toggle @open="open" @close="close">
			<u-parse
			    :content="content"
			    @load="load"
				:tag-style="tagStyle"
			></u-parse>
		</u-read-more>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				content: `<p>随着数字技术的飞速发展，移动支付已经成为了我们日常生活中不可或缺的一部分。近年来，中国央行推出的数字人民币体系日益受到关注。最近，数字人民币app新增了生活缴费、手机充话费、乘车码等功能，更是给广大用户带来了诸多便利。本文将详细介绍这些新功能及其对用户生活的积极影响。
				为了进一步方便广大用户的生活，数字人民币app最近新增了生活缴费功能。用户只需打开数字人民币app，在“服务”页面中选择“生活缴费”，然后根据需要选择缴费类型，如水、电、燃气等。接下来，只需输入相应的缴费信息，系统便会自动从数字人民币钱包中扣除相应金额。此项功能不仅简化了缴费流程，还避免了用户排队等候的麻烦，大大提高了生活效率。
				为了满足广大用户的话费充值需求，数字人民币app还新增了手机充话费功能。用户只需在数字人民币app中选择“手机充话费”，然后输入手机号码和充值金额，即可完成话费充值。与传统的充值方式相比，这种方式更加便捷，且支持多种支付方式，无论是银行卡还是数字人民币钱包，均可轻松完成支付。这无疑给用户带来了更加流畅的使用体验。
				为了方便用户的出行，数字人民币app还新增了乘车码功能。用户在数字人民币app中打开乘车码，将生成的二维码对准公交、地铁等公共交通设备的扫码口，即可完成支付。目前，该功能仅支持杭州市和绍兴市范围内推广应用，用户在出行时无需携带现金或银行卡，十分便捷。</p>`,
				showHeight: 500,
				tagStyle: {
					p: 'color: #606266; line-height: 28px;'
				}
			}
		},
		methods: {
			load() {
				this.$refs.uReadMore.init()
			},
			open(name) {
				console.log('open', name);
			},
			close(name) {
				console.log('close', name);
			}
		},
	}
</script>

<style lang="scss">

</style>