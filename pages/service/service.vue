<template>
	<view class="news-container">
		<!-- 页面标题 -->
		<view class="page-header">
			<text class="page-title">每日新闻简讯</text>
			<text class="page-subtitle">了解最新资讯动态</text>
		</view>
		
		<!-- 新闻列表 -->
		<view class="news-list">
			<view class="news-item" v-for="(item,index) in noticeList" :key="item.id || index" @click="goToDetail(item)">
				<view class="news-card">
					<view class="news-content">
						<view class="news-title">
							{{item.title}}
						</view>
						<view class="news-description">
							{{item.description}}
						</view>
						<view class="news-meta">
							<view class="news-source">
								<u-icon name="bookmark" size="24" color="#ff6b35"></u-icon>
								<text>{{item.source}}</text>
							</view>
							<view class="news-time">
								<u-icon name="clock" size="24" color="#999"></u-icon>
								<text>{{item.ctime}}</text>
							</view>
						</view>
					</view>
					
					<view class="news-image">
						<u-image width="120" height="90" radius="12"
							:src="item.picUrl" mode="aspectFill"></u-image>
					</view>
				</view>
				
				<!-- 阅读更多指示器 -->
				<view class="read-more">
					<text>点击阅读全文</text>
					<u-icon name="arrow-right" size="24" color="#007aff"></u-icon>
				</view>
			</view>
		</view>
		
		<!-- 加载状态 -->
		<view class="loading-container" v-if="loading">
			<u-loading-icon></u-loading-icon>
			<text class="loading-text">正在加载新闻...</text>
		</view>
		
		<!-- 空状态 -->
		<view class="empty-container" v-if="!loading && (!noticeList || noticeList.length === 0)">
			<u-empty text="暂无新闻内容" icon="news"></u-empty>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				noticeList: [],
				loading: false
			}
		},
		onLoad() {
			this.getNewsList();
			var _this = this;
			uni.$on('refreshNews', function(data) {
				_this.getNewsList()
			});
		},
		onShow() {
			// 页面显示时刷新数据
			this.getNewsList();
		},
		onPullDownRefresh() {
			// 下拉刷新
			this.getNewsList().then(() => {
				uni.stopPullDownRefresh();
			});
		},
		methods: {
			// 获取新闻列表
			getNewsList() {
				return new Promise((resolve, reject) => {
					this.loading = true;
					uni.request({
						url: 'https://apis.tianapi.com/generalnews/index?key=33f9a84cdbca413f671f904d529da17a',
						method: "GET",
						header: {
							'Authorization': uni.getStorageSync("token")
						},
						success: (res) => {
							console.log('新闻列表:', res);
							this.loading = false;

							if (res.statusCode == 200) {
								if (res.data.code == 200) {
									this.noticeList = res.data.result.newslist || [];
									resolve(res.data.result.newslist);
								} else if (res.data.code == 500) {
									uni.$u.toast(res.data.msg);
									reject(res.data.msg);
								} else {
									uni.$u.toast('系统服务异常,请联系管理员');
									reject('系统服务异常');
								}
							} else {
								uni.$u.toast('网络请求失败');
								reject('网络请求失败');
							}
						},
						fail: (errors) => {
							console.log('请求错误:', errors);
							this.loading = false;
							uni.$u.toast('网络连接失败');
							reject(errors);
						}
					});
				});
			},
			
			// 跳转到新闻详情页面
			goToDetail(item) {
				if (!item) {
					uni.$u.toast('新闻信息不完整');
					return;
				}
				
				// 跳转到详情页面，传递新闻数据
				uni.navigateTo({
					url: `/pages/service/serviceDetail?newsData=${encodeURIComponent(JSON.stringify(item))}`
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.news-container {
		min-height: 100vh;
		background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
		padding: 0;
	}

	.page-header {
		padding: 40rpx 30rpx 30rpx;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		text-align: center;
		border-radius: 0 0 40rpx 40rpx;
		margin-bottom: 30rpx;
		box-shadow: 0 8rpx 32rpx rgba(102, 126, 234, 0.3);

		.page-title {
			font-size: 48rpx;
			font-weight: bold;
			display: block;
			margin-bottom: 10rpx;
		}

		.page-subtitle {
			font-size: 28rpx;
			opacity: 0.9;
			display: block;
		}
	}

	.news-list {
		padding: 0 30rpx;
	}

	.news-item {
		margin-bottom: 30rpx;
		background: white;
		border-radius: 24rpx;
		box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
		overflow: hidden;
		transition: all 0.3s ease;
		position: relative;

		&:hover {
			transform: translateY(-4rpx);
			box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.12);
		}

		&:active {
			transform: translateY(0);
			box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
		}
	}

	.news-card {
		display: flex;
		flex-direction: row;
		padding: 30rpx;
		align-items: flex-start;
	}

	.news-content {
		flex: 1;
		margin-right: 20rpx;
	}

	.news-title {
		font-size: 32rpx;
		font-weight: 600;
		color: #2c3e50;
		line-height: 1.4;
		margin-bottom: 16rpx;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}

	.news-description {
		font-size: 28rpx;
		color: #7f8c8d;
		line-height: 1.5;
		margin-bottom: 20rpx;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}

	.news-meta {
		display: flex;
		flex-direction: column;
		gap: 12rpx;
	}

	.news-source,
	.news-time {
		display: flex;
		align-items: center;
		gap: 8rpx;
		font-size: 24rpx;

		text {
			color: #95a5a6;
		}
	}

	.news-source text {
		color: #ff6b35;
		font-weight: 500;
	}

	.news-image {
		flex-shrink: 0;
		border-radius: 16rpx;
		overflow: hidden;
		box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
	}

	.read-more {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8rpx;
		padding: 20rpx 30rpx;
		background: linear-gradient(90deg, #f8f9fa 0%, #e9ecef 100%);
		border-top: 1rpx solid #dee2e6;

		text {
			font-size: 26rpx;
			color: #007aff;
			font-weight: 500;
		}
	}

	.loading-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 80rpx 30rpx;
		gap: 20rpx;

		.loading-text {
			font-size: 28rpx;
			color: #95a5a6;
		}
	}

	.empty-container {
		padding: 100rpx 30rpx;
		display: flex;
		justify-content: center;
	}

	/* 响应式设计 */
	@media screen and (max-width: 750rpx) {
		.news-card {
			flex-direction: column;
		}

		.news-content {
			margin-right: 0;
			margin-bottom: 20rpx;
		}

		.news-image {
			align-self: center;
		}
	}
</style>
