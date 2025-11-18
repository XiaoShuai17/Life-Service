<template>
	<view class="index-container">
		<view class="index-header">
			<view class="logo-container">
				<u--image :showLoading="true" :src="src" width="40px" height="40px" class="logo-image"></u--image>
			</view>

			<view class="index-search">
				<u-search placeholder="搜索服务、资讯、活动" :showAction="showAction" height="40px" shape="round" bgColor="#f5f5f5"></u-search>
			</view>
		</view>

		<view class="banner">
			<u-swiper height="200px" :list="bannerList" keyName="img" @click="bannerClick" radius="10" indicatorMode="dot"></u-swiper>
		</view>

		<view class="notice-bar">
			<u-notice-bar :text="text1" bgColor="#f8f8f8" color="#2979ff" icon="volume" fontSize="26rpx"></u-notice-bar>
		</view>

		<view class="service-grid">
			<u-grid :border="false" col="4">
				<u-grid-item v-for="(listItem,listIndex) in applicationList" :key="listIndex"
					@click="applicationClick(listItem.id)">
					<view class="grid-item-content">
						<u-icon :customStyle="{paddingTop:20+'rpx'}" :name="'https://www.gzzyue.com/prod-api/'+listItem.applicationLogo"
							:size="36"></u-icon>
						<text class="grid-text">{{listItem.applicationName}}</text>
					</view>
				</u-grid-item>
			</u-grid>
		</view>
		
		<view class="content-section">
			<u-tabs :list="list4" lineWidth="30" lineColor="#2979ff"
				:activeStyle="{color: '#2979ff',fontWeight: 'bold',transform: 'scale(1.05)'}"
				:inactiveStyle="{color: '#606266',transform: 'scale(1)'}"
				itemStyle="padding-left: 15px; padding-right: 15px; height: 40px;"
				@change="tabsChange">
			</u-tabs>
			
			<!-- 活动内容区域 -->
			<view class="tab-content" v-if="currentTab === 0">
				<u-row customStyle="margin-bottom: 15px">
					<u-col span="6">
						<view class="card-item">
							<image src="https://img.alicdn.com/imgextra/i2/O1CN01HrVl531pJnk3MCUYc_!!6000000005342-0-tps-1316-736.jpg" mode="aspectFill" class="card-image"></image>
							<view class="card-info">
								<text class="card-title">焕新礼遇,赢1000元购物卡</text>
								<text class="card-desc">限时活动中</text>
							</view>
						</view>
						<view class="card-item">
							<image src="https://img.alicdn.com/imgextra/i3/O1CN01NRSdOO1PXAo5H6IwA_!!6000000001855-0-tps-1316-736.jpg" mode="aspectFill" class="card-image"></image>
							<view class="card-info">
								<text class="card-title">5GB特惠流量,月月放心用</text>
								<text class="card-desc">新用户专享</text>
							</view>
						</view>
					</u-col>
					<u-col span="6">
						<view class="card-item">
							<image src="https://img.alicdn.com/imgextra/i1/O1CN01Kd0UyA1WUBFLpwGwS_!!6000000002794-0-tps-1316-736.jpg" mode="aspectFill" class="card-image"></image>
							<view class="card-info">
								<text class="card-title">[低至3折] 热门VIP+大流量</text>
								<text class="card-desc">会员日特惠</text>
							</view>
						</view>
						<view class="card-item">
							<image src="https://img.alicdn.com/imgextra/i4/O1CN01Tn4r3S24lcXjOZGAd_!!6000000007427-0-tps-1316-736.jpg" mode="aspectFill" class="card-image"></image>
							<view class="card-info">
								<text class="card-title">宽带大提速,1000Mbps</text>
								<text class="card-desc">限时优惠中</text>
							</view>
						</view>
					</u-col>
				</u-row>
			</view>
			
			<!-- 推荐内容区域 -->
			<view class="tab-content" v-if="currentTab === 1">
				<view class="recommend-list">
					<view class="recommend-item" v-for="(item, index) in recommendList" :key="index">
						<image :src="item.image" mode="aspectFill" class="recommend-image"></image>
						<view class="recommend-info">
							<text class="recommend-title">{{item.title}}</text>
							<text class="recommend-desc">{{item.desc}}</text>
							<view class="recommend-meta">
								<text class="recommend-tag">{{item.tag}}</text>
								<text class="recommend-time">{{item.time}}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 关注内容区域 -->
			<view class="tab-content" v-if="currentTab === 2">
				<view class="follow-empty" v-if="followList.length === 0">
					<u-empty mode="list" icon="http://cdn.uviewui.com/uview/empty/list.png" text="暂无关注内容"></u-empty>
					<u-button type="primary" size="small" text="去发现" class="follow-button"></u-button>
				</view>
				<view class="follow-list" v-else>
					<view class="follow-item" v-for="(item, index) in followList" :key="index">
						<image :src="item.image" mode="aspectFill" class="follow-image"></image>
						<view class="follow-info">
							<text class="follow-title">{{item.title}}</text>
							<text class="follow-desc">{{item.desc}}</text>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 电影内容区域 -->
			<view class="tab-content" v-if="currentTab === 3">
				<view class="movie-list">
					<view class="movie-item" v-for="(item, index) in movieList" :key="index">
						<image :src="item.image" mode="aspectFill" class="movie-image"></image>
						<view class="movie-info">
							<text class="movie-title">{{item.title}}</text>
							<text class="movie-score">{{item.score}}分</text>
							<text class="movie-desc">{{item.desc}}</text>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 美食内容区域 -->
			<view class="tab-content" v-if="currentTab === 4">
				<view class="food-list">
					<view class="food-item" v-for="(item, index) in foodList" :key="index">
						<image :src="item.image" mode="aspectFill" class="food-image"></image>
						<view class="food-info">
							<text class="food-title">{{item.title}}</text>
							<text class="food-desc">{{item.desc}}</text>
							<view class="food-meta">
								<text class="food-tag">{{item.tag}}</text>
								<text class="food-address">{{item.address}}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 文化内容区域 -->
			<view class="tab-content" v-if="currentTab === 5">
				<view class="culture-list">
					<view class="culture-item" v-for="(item, index) in cultureList" :key="index">
						<image :src="item.image" mode="aspectFill" class="culture-image"></image>
						<view class="culture-info">
							<text class="culture-title">{{item.title}}</text>
							<text class="culture-desc">{{item.desc}}</text>
							<view class="culture-meta">
								<text class="culture-time">{{item.time}}</text>
								<text class="culture-location">{{item.location}}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 财经内容区域 -->
			<view class="tab-content" v-if="currentTab === 6">
				<view class="finance-list">
					<view class="finance-item" v-for="(item, index) in financeList" :key="index">
						<image :src="item.image" mode="aspectFill" class="finance-image"></image>
						<view class="finance-info">
							<text class="finance-title">{{item.title}}</text>
							<text class="finance-desc">{{item.desc}}</text>
							<view class="finance-meta">
								<text class="finance-tag">{{item.tag}}</text>
								<text class="finance-time">{{item.time}}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import color from '../../uni_modules/uview-ui/libs/config/color'
	export default {
		data() {
			return {
				currentTab: 0, // 当前选中的标签页索引
				list4: [{
					name: '活动'
				}, {
					name: '推荐',
					badge: {
						isDot: true
					}
				}, {
					name: '关注',
				}, {
					name: '电影'
				}, {
					name: '美食'
				}, {
					name: '文化'
				}, {
					name: '财经'
				}],
				applicationList: [],
				bgColor: '#f8f8f8',
				showAction: false,
				text1: '新人注册首冲优惠！邀请好友即可获得优惠！',
				src: 'https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fss2.meipian.me%2Fusers%2F4958948%2Faf7a4b0aef204adb978ef9d8c9ed4efc.jpg%3Fmeipian-watermark%2Fbucket%2Fivwen%2Fkey%2FdXNlcnMvNDk1ODk0OC9hZjdhNGIwYWVmMjA0YWRiOTc4ZWY5ZDhjOWVkNGVmYy5qcGc%3D%2Fnickname%2F5aSp6Jm5%2Fuserid%2FNDk1ODk0OA%3D%3D%2Fsign%2F5c23e924e08b5545c77bd2eec07e46ec&refer=http%3A%2F%2Fss2.meipian.me&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1706145768&t=75c23ad40521c0ed03547757cb9d5388',
				title: '首页',
				bannerList: [],
				urls: [],
				// 推荐列表数据
				recommendList: [
					{
						image: 'https://img.alicdn.com/imgextra/i2/O1CN01HrVl531pJnk3MCUYc_!!6000000005342-0-tps-1316-736.jpg',
						title: '生活缴费优惠活动',
						desc: '水电燃气缴费享受满减优惠，最高减免50元',
						tag: '热门',
						time: '刚刚'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i3/O1CN01NRSdOO1PXAo5H6IwA_!!6000000001855-0-tps-1316-736.jpg',
						title: '手机充值特惠',
						desc: '充值100元送20元，多充多送',
						tag: '限时',
						time: '10分钟前'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i1/O1CN01Kd0UyA1WUBFLpwGwS_!!6000000002794-0-tps-1316-736.jpg',
						title: '生活服务大礼包',
						desc: '新用户专享，多项服务优惠券礼包',
						tag: '新人专享',
						time: '30分钟前'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i4/O1CN01Tn4r3S24lcXjOZGAd_!!6000000007427-0-tps-1316-736.jpg',
						title: '宽带提速优惠套餐',
						desc: '100M提速至500M，月付低至50元',
						tag: '特惠',
						time: '1小时前'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i2/O1CN01HrVl531pJnk3MCUYc_!!6000000005342-0-tps-1316-736.jpg',
						title: '智能家居套装',
						desc: '智能音箱+智能灯泡+智能插座，打造智慧生活',
						tag: '新品',
						time: '2小时前'
					}
				],
				// 关注列表数据
				followList: [
					{
						image: 'https://img.alicdn.com/imgextra/i3/O1CN01NRSdOO1PXAo5H6IwA_!!6000000001855-0-tps-1316-736.jpg',
						title: '生活服务优惠活动',
						desc: '关注生活服务号，获取更多优惠信息'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i1/O1CN01Kd0UyA1WUBFLpwGwS_!!6000000002794-0-tps-1316-736.jpg',
						title: '每日资讯推送',
						desc: '关注获取每日最新资讯和优惠活动'
					}
				],
				// 电影列表数据
				movieList: [
					{
						image: 'https://img.alicdn.com/imgextra/i4/O1CN01Tn4r3S24lcXjOZGAd_!!6000000007427-0-tps-1316-736.jpg',
						title: '长安三万里',
						score: '9.2',
						desc: '唐朝诗人李白与高适的传奇故事'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i2/O1CN01HrVl531pJnk3MCUYc_!!6000000005342-0-tps-1316-736.jpg',
						title: '独行月球',
						score: '8.6',
						desc: '沈腾马丽主演科幻喜剧'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i3/O1CN01NRSdOO1PXAo5H6IwA_!!6000000001855-0-tps-1316-736.jpg',
						title: '流浪地球2',
						score: '9.0',
						desc: '中国科幻电影代表作'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i1/O1CN01Kd0UyA1WUBFLpwGwS_!!6000000002794-0-tps-1316-736.jpg',
						title: '满江红',
						score: '8.8',
						desc: '沉浸式古装悬疑剧情片'
					}
				],
				// 美食列表数据
				foodList: [
					{
						image: 'https://img.alicdn.com/imgextra/i2/O1CN01HrVl531pJnk3MCUYc_!!6000000005342-0-tps-1316-736.jpg',
						title: '人气火锅店推荐',
						desc: '城市热门火锅店排行榜，不容错过的美味体验',
						tag: '推荐',
						address: '多个商圈门店'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i3/O1CN01NRSdOO1PXAo5H6IwA_!!6000000001855-0-tps-1316-736.jpg',
						title: '日料寿司专场',
						desc: '正宗日式料理，新鲜食材直供',
						tag: '人气',
						address: '市中心商圈'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i4/O1CN01Tn4r3S24lcXjOZGAd_!!6000000007427-0-tps-1316-736.jpg',
						title: '米其林星级餐厅',
						desc: '顶级美食体验，提前预约享优惠',
						tag: '高端',
						address: '滨江区域'
					}
				],
				// 文化列表数据
				cultureList: [
					{
						image: 'https://img.alicdn.com/imgextra/i1/O1CN01Kd0UyA1WUBFLpwGwS_!!6000000002794-0-tps-1316-736.jpg',
						title: '城市博物馆展览',
						desc: '古代文物特展，了解历史文化',
						time: '2023.8.10-2023.10.15',
						location: '市博物馆'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i2/O1CN01HrVl531pJnk3MCUYc_!!6000000005342-0-tps-1316-736.jpg',
						title: '交响乐演奏会',
						desc: '世界名曲交响乐现场演奏',
						time: '2023.8.20 19:30',
						location: '音乐厅'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i3/O1CN01NRSdOO1PXAo5H6IwA_!!6000000001855-0-tps-1316-736.jpg',
						title: '传统文化体验',
						desc: '非物质文化遗产展示与互动',
						time: '常设展览',
						location: '文化中心'
					}
				],
				// 财经列表数据
				financeList: [
					{
						image: 'https://img.alicdn.com/imgextra/i4/O1CN01Tn4r3S24lcXjOZGAd_!!6000000007427-0-tps-1316-736.jpg',
						title: '投资理财课堂',
						desc: '专业投资顾问教你科学理财',
						tag: '理财',
						time: '每周更新'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i1/O1CN01Kd0UyA1WUBFLpwGwS_!!6000000002794-0-tps-1316-736.jpg',
						title: '股市行情分析',
						desc: '每日股市动态与专业解读',
						tag: '股票',
						time: '每日更新'
					},
					{
						image: 'https://img.alicdn.com/imgextra/i2/O1CN01HrVl531pJnk3MCUYc_!!6000000005342-0-tps-1316-736.jpg',
						title: '基金定投攻略',
						desc: '长期稳健投资方案推荐',
						tag: '基金',
						time: '每周更新'
					}
				]
			}
		},
		onLoad() {
			this.getBanner()
			this.getapplicationList()
		},
		methods: {
			// 标签页切换事件
			tabsChange(e) {
				// u-tabs 组件传递的是一个对象，包含 index 属性
				const index = typeof e === 'number' ? e : (e && e.index !== undefined ? e.index : 0);
				this.currentTab = index;
				// 添加安全检查，确保 this.list4[index] 存在
				if (this.list4 && this.list4[index]) {
					console.log('当前选中的标签页:', this.list4[index].name);
				} else {
					console.log('当前选中的标签页索引:', index);
				}
			},
			loadmore() {
				for (let i = 0; i < 30; i++) {
					this.courseList.push({
						url: this.urls[uni.$u.random(0, this.urls.length - 1)]
					})
				}
			},
			bannerClick(index) {
				console.log(index, this.bannerList[index].id)	
				uni.navigateTo({
					url: '/pages/index/bannerDetail?id=' + this.bannerList[index].id
				})
			},

			getBanner() {
				uni.request({
					url: 'https://www.gzzyue.com/prod-api/system/homePageRotation/list', //登录真实接口地址。
					method: "GET",
					header: {
						'Authorization': uni.getStorageSync("token")
					},
					success: (res) => {
						console.log('banner:', res);
						if (res.statusCode == 200) {
							if (res.data.code == 200) {
								for (let s of res.data.rows) {
									this.bannerList.push({
										id: s.id,
										img: "https://www.gzzyue.com/prod-api/" + s.rotationMap
									})
								}
								console.log('bannerList:', this.bannerList)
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

			getapplicationList(index = 0) {
				uni.request({
					url: 'https://www.gzzyue.com/prod-api/system/application/list',
					method: "GET",
					header: {
						'Authorization': uni.getStorageSync("token")
					},
					success: (res) => {
						console.log('applicationList:', res);
						if (res.statusCode == 200) {
							if (res.data.code == 200) {
								this.applicationList = res.data.rows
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
			applicationClick(id) {
				console.log(id)
				switch (id) {
					case 1:
						uni.navigateTo({
							url: '/pages/wo/about'
						});
						break;
					case 3:
						uni.navigateTo({
							url: '/pages/service/service'
						});
						break;
					case '电费':
						uni.navigateTo({
							url: '/pages/life/payDateil?categoryId=' + 3
						});
						break;
					case '燃气费':
						uni.navigateTo({
							url: '/pages/life/payDateil?categoryId=' + 4
						});
						break;
				}
			}
		},
	}
</script>

<style scoped lang="scss">
	.index-container {
		background-color: #f7f7f7;
		padding-bottom: 30rpx;
		
		.index-header {
			display: flex;
			align-items: center;
			padding: 20rpx 30rpx;
			background-color: #ffffff;
			
			.logo-container {
				display: flex;
				align-items: center;
				
				.logo-image {
					border-radius: 50%;
					overflow: hidden;
				}
			}
		}

		.index-search {
			margin-left: 20rpx;
			flex: 1;
		}
		
		.banner {
			margin: 20rpx;
			border-radius: 20rpx;
			overflow: hidden;
			box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
		}
		
		.notice-bar {
			margin: 0 20rpx 20rpx;
			border-radius: 10rpx;
			overflow: hidden;
		}
		
		.service-grid {
			margin: 0 20rpx 20rpx;
			background-color: #ffffff;
			border-radius: 20rpx;
			padding: 20rpx 0;
			box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
			
			.grid-item-content {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				padding: 20rpx 0;
			}
			
			.grid-text {
				font-size: 24rpx;
				color: #333;
				margin-top: 10rpx;
			}
		}
		
		.content-section {
			margin: 0 20rpx;
			background-color: #ffffff;
			border-radius: 20rpx;
			overflow: hidden;
			box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
			
			.tab-content {
				padding: 20rpx;
			}
			
			// 卡片样式
			.card-item {
				position: relative;
				margin-bottom: 20rpx;
				border-radius: 16rpx;
				overflow: hidden;
				box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
				
				.card-image {
					width: 100%;
					height: 200rpx;
					border-radius: 16rpx;
				}
				
				.card-info {
					position: absolute;
					bottom: 0;
					left: 0;
					right: 0;
					padding: 16rpx;
					background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
					
					.card-title {
						color: #ffffff;
						font-size: 28rpx;
						font-weight: bold;
						display: block;
					}
					
					.card-desc {
						color: #f0f0f0;
						font-size: 24rpx;
						display: block;
						margin-top: 6rpx;
					}
				}
			}
			
			// 推荐列表样式
			.recommend-list {
				.recommend-item {
					display: flex;
					margin-bottom: 30rpx;
					
					.recommend-image {
						width: 200rpx;
						height: 150rpx;
						border-radius: 12rpx;
						margin-right: 20rpx;
					}
					
					.recommend-info {
						flex: 1;
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						
						.recommend-title {
							font-size: 28rpx;
							font-weight: bold;
							color: #333;
						}
						
						.recommend-desc {
							font-size: 24rpx;
							color: #666;
							margin: 10rpx 0;
						}
						
						.recommend-meta {
							display: flex;
							justify-content: space-between;
							align-items: center;
							
							.recommend-tag {
								padding: 4rpx 12rpx;
								background-color: #f0f9ff;
								color: #2979ff;
								font-size: 20rpx;
								border-radius: 20rpx;
							}
							
							.recommend-time {
								font-size: 20rpx;
								color: #999;
							}
						}
					}
				}
				
				// 美食列表样式
				.food-list {
					.food-item {
						display: flex;
						margin-bottom: 30rpx;
						
						.food-image {
							width: 200rpx;
							height: 150rpx;
							border-radius: 12rpx;
							margin-right: 20rpx;
						}
						
						.food-info {
							flex: 1;
							display: flex;
							flex-direction: column;
							justify-content: space-between;
							
							.food-title {
								font-size: 28rpx;
								font-weight: bold;
								color: #333;
							}
							
							.food-desc {
								font-size: 24rpx;
								color: #666;
								margin: 10rpx 0;
							}
							
							.food-meta {
								display: flex;
								justify-content: space-between;
								align-items: center;
								
								.food-tag {
									padding: 4rpx 12rpx;
									background-color: #fff5f0;
									color: #ff6b35;
									font-size: 20rpx;
									border-radius: 20rpx;
								}
								
								.food-address {
									font-size: 20rpx;
									color: #999;
								}
							}
						}
					}
				}
				
				// 文化列表样式
				.culture-list {
					.culture-item {
						display: flex;
						margin-bottom: 30rpx;
						
						.culture-image {
							width: 200rpx;
							height: 150rpx;
							border-radius: 12rpx;
							margin-right: 20rpx;
						}
						
						.culture-info {
							flex: 1;
							display: flex;
							flex-direction: column;
							justify-content: space-between;
							
							.culture-title {
								font-size: 28rpx;
								font-weight: bold;
								color: #333;
							}
							
							.culture-desc {
								font-size: 24rpx;
								color: #666;
								margin: 10rpx 0;
							}
							
							.culture-meta {
								display: flex;
								justify-content: space-between;
								align-items: center;
								
								.culture-time {
									padding: 4rpx 12rpx;
									background-color: #f0f7ff;
									color: #3d7eff;
									font-size: 20rpx;
									border-radius: 20rpx;
								}
								
								.culture-location {
									font-size: 20rpx;
									color: #999;
								}
							}
						}
					}
				}
				
				// 财经列表样式
				.finance-list {
					.finance-item {
						display: flex;
						margin-bottom: 30rpx;
						
						.finance-image {
							width: 200rpx;
							height: 150rpx;
							border-radius: 12rpx;
							margin-right: 20rpx;
						}
						
						.finance-info {
							flex: 1;
							display: flex;
							flex-direction: column;
							justify-content: space-between;
							
							.finance-title {
								font-size: 28rpx;
								font-weight: bold;
								color: #333;
							}
							
							.finance-desc {
								font-size: 24rpx;
								color: #666;
								margin: 10rpx 0;
							}
							
							.finance-meta {
								display: flex;
								justify-content: space-between;
								align-items: center;
								
								.finance-tag {
									padding: 4rpx 12rpx;
									background-color: #f0fff5;
									color: #27ae60;
									font-size: 20rpx;
									border-radius: 20rpx;
								}
								
								.finance-time {
									font-size: 20rpx;
									color: #999;
								}
							}
						}
					}
				}
			}
			
			// 关注列表样式
			.follow-empty {
				display: flex;
				flex-direction: column;
				align-items: center;
				padding: 40rpx 0;
				
				.follow-button {
					margin-top: 30rpx;
				}
			}
			
			// 电影列表样式
			.movie-list {
				.movie-item {
					display: flex;
					margin-bottom: 30rpx;
					
					.movie-image {
						width: 180rpx;
						height: 240rpx;
						border-radius: 12rpx;
						margin-right: 20rpx;
					}
					
					.movie-info {
						flex: 1;
						display: flex;
						flex-direction: column;
						
						.movie-title {
							font-size: 28rpx;
							font-weight: bold;
							color: #333;
						}
						
						.movie-score {
							font-size: 24rpx;
							color: #ff9900;
							margin: 10rpx 0;
						}
						
						.movie-desc {
							font-size: 24rpx;
							color: #666;
						}
					}
				}
			}
		}
	}
</style>