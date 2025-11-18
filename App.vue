<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
			// 检查用户是否已登录
			const token = uni.getStorageSync('token')
			if (!token) {
				// 如果没有token，跳转到登录页面
				uni.reLaunch({
					url: '/pages/login/login'
				})
			}
		},
		onShow: function() {
			console.log('App Show')
			// 每次显示应用时也检查登录状态
			const token = uni.getStorageSync('token')
			const currentPage = this.$mp && this.$mp.page && this.$mp.page.route
			// 如果当前页面不是登录或注册页面，且没有token，则跳转到登录页
			if (!token && currentPage && 
				currentPage !== 'pages/login/login' && 
				currentPage !== 'pages/register/register') {
				uni.reLaunch({
					url: '/pages/login/login'
				})
			}
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/* 注意要写在第一行，同时给style标签加入lang="scss"属性 */
	@import "@/uni_modules/uview-ui/index.scss";
</style>
