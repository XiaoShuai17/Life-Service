<template>
	<view class="news-detail-container">
		<!-- 新闻详情内容 -->
		<view class="news-detail">
			<!-- 新闻标题 -->
			<view class="news-title">
				{{newsData.title}}
			</view>
			
			<!-- 新闻元信息 -->
			<view class="news-meta">
				<view class="meta-item">
					<u-icon name="bookmark" size="32" color="#ff6b35"></u-icon>
					<text class="source">{{newsData.source}}</text>
				</view>
				<view class="meta-item">
					<u-icon name="clock" size="32" color="#999"></u-icon>
					<text class="time">{{newsData.ctime}}</text>
				</view>
			</view>

			<!-- 新闻图片 -->
			<view class="news-image" v-if="newsData.picUrl">
				<u-image :src="newsData.picUrl" mode="aspectFill" radius="16" width="100%" height="400"></u-image>
			</view>
			
			<!-- 新闻内容 -->
			<view class="news-content">
				<text class="content-text">{{newsData.description}}</text>
			</view>
		</view>
		
		<!-- 互动区域 -->
		<view class="interaction-section">
			<!-- 点赞按钮 -->
			<view class="like-section">
				<u-button 
					:type="isLiked ? 'error' : 'default'" 
					size="large"
					:loading="likeLoading"
					@click="handleLike">
					<u-icon :name="isLiked ? 'heart-fill' : 'heart'" size="32" :color="isLiked ? '#fff' : '#ff6b35'"></u-icon>
					<text style="margin-left: 8rpx;">{{isLiked ? '已点赞' : '点赞'}}</text>
				</u-button>
			</view>
		</view>
		
		<!-- 评论区域 -->
		<view class="comment-section">
			<view class="section-title">
				<u-icon name="chat" size="36" color="#007aff"></u-icon>
				<text>评论区 ({{commentTotal}})</text>
			</view>
			
			<!-- 评论列表 -->
			<view class="comment-list" v-if="commentList.length > 0">
				<view class="comment-item" v-for="(comment, index) in displayComments" :key="comment.id">
					<view class="comment-header">
						<view class="user-info">
							<u-avatar :text="comment.userName" size="60" fontSize="24"></u-avatar>
							<view class="user-details">
								<text class="username">{{comment.userName}}</text>
								<text class="comment-time">{{comment.commentDate}}</text>
							</view>
						</view>
						<view class="like-info">
							<u-icon name="thumb-up" size="28" color="#ff6b35"></u-icon>
							<text class="like-count">{{comment.likeNum}}</text>
						</view>
					</view>
					<view class="comment-content">
						<text>{{comment.content}}</text>
					</view>
				</view>
			</view>
			
			<!-- 展开更多按钮 -->
			<view class="load-more" v-if="commentList.length < commentTotal && !commentLoading">
				<u-button type="info" size="large" plain @click="loadMoreComments">
					<text>展开更多评论</text>
					<u-icon name="arrow-down" size="28" style="margin-left: 8rpx;"></u-icon>
				</u-button>
			</view>
			
			<!-- 评论加载状态 -->
			<view class="comment-loading" v-if="commentLoading">
				<u-loading-icon></u-loading-icon>
				<text>正在加载评论...</text>
			</view>
			
			<!-- 暂无评论 -->
			<view class="no-comments" v-if="!commentLoading && commentList.length === 0">
				<u-empty text="暂无评论" icon="chat"></u-empty>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				newsData: {}, // 新闻数据
				isLiked: false, // 是否已点赞
				likeLoading: false, // 点赞加载状态
				commentList: [], // 评论列表
				commentTotal: 0, // 评论总数
				commentLoading: false, // 评论加载状态
				commentPage: 1, // 评论页码
				commentPageSize: 10, // 每页评论数
				displayCommentCount: 3 // 初始显示评论数
			};
		},
		computed: {
			// 显示的评论列表（用于展开更多功能）
			displayComments() {
				return this.commentList.slice(0, this.displayCommentCount);
			}
		},
		onLoad(option) {
			// 获取传递的新闻数据
			if (option.newsData) {
				try {
					this.newsData = JSON.parse(decodeURIComponent(option.newsData));
					console.log('新闻数据:', this.newsData);
					
					// 加载评论列表
					this.loadComments();
				} catch (e) {
					console.error('解析新闻数据失败:', e);
					uni.$u.toast('新闻数据解析失败');
					uni.navigateBack();
				}
			} else {
				uni.$u.toast('缺少新闻数据');
				uni.navigateBack();
			}
		},
		methods: {
			// 处理点赞
			handleLike() {
				if (this.likeLoading) return;
				
				// 模拟新闻ID（实际应用中应该从新闻数据中获取）
				const newsId = this.newsData.id || 1;
				
				this.likeLoading = true;
				uni.request({
					url: `/prod-api/api/living/press/press/like/${newsId}`,
					method: "PUT",
					header: {
						'Authorization': uni.getStorageSync("token"),
						'Content-Type': 'application/json'
					},
					success: (res) => {
						console.log('点赞结果:', res);
						this.likeLoading = false;
						
						if (res.statusCode == 200) {
							if (res.data.code == 200) {
								this.isLiked = !this.isLiked;
								uni.$u.toast(this.isLiked ? '点赞成功' : '取消点赞');
							} else {
								uni.$u.toast(res.data.msg || '操作失败');
							}
						} else {
							uni.$u.toast('网络请求失败');
						}
					},
					fail: (errors) => {
						console.log('点赞请求失败:', errors);
						this.likeLoading = false;
						uni.$u.toast('网络连接失败');
					}
				});
			},
			
			// 加载评论列表
			loadComments(page = 1) {
				if (this.commentLoading) return;
				
				// 模拟新闻ID（实际应用中应该从新闻数据中获取）
				const newsId = this.newsData.id || 1;
				
				this.commentLoading = true;
				uni.request({
					url: '/prod-api/api/living/press/comments/list',
					method: "GET",
					data: {
						newsId: newsId,
						pageNum: page,
						pageSize: this.commentPageSize
					},
					header: {
						'Authorization': uni.getStorageSync("token")
					},
					success: (res) => {
						console.log('评论列表:', res);
						this.commentLoading = false;
						
						if (res.statusCode == 200) {
							if (res.data.code == 200) {
								const newComments = res.data.rows || [];
								
								if (page === 1) {
									// 首次加载
									this.commentList = newComments;
								} else {
									// 加载更多
									this.commentList = [...this.commentList, ...newComments];
								}
								
								this.commentTotal = parseInt(res.data.total) || 0;
								this.commentPage = page;
							} else {
								uni.$u.toast(res.data.msg || '获取评论失败');
							}
						} else {
							uni.$u.toast('网络请求失败');
						}
					},
					fail: (errors) => {
						console.log('评论请求失败:', errors);
						this.commentLoading = false;
						uni.$u.toast('网络连接失败');
					}
				});
			},
			
			// 加载更多评论
			loadMoreComments() {
				// 增加显示的评论数量
				this.displayCommentCount += 5;
				
				// 如果显示的评论数量超过已加载的评论，则加载更多数据
				if (this.displayCommentCount >= this.commentList.length && this.commentList.length < this.commentTotal) {
					this.loadComments(this.commentPage + 1);
				}
			},
			
			// 获取评论详细信息（预留功能）
			getCommentDetail(commentId) {
				uni.request({
					url: `/prod-api/api/living/press/comments/${commentId}`,
					method: "GET",
					header: {
						'Authorization': uni.getStorageSync("token")
					},
					success: (res) => {
						console.log('评论详情:', res);
						if (res.statusCode == 200 && res.data.code == 200) {
							// 处理评论详情数据
							console.log('评论详情数据:', res.data.data);
						} else {
							uni.$u.toast(res.data.msg || '获取评论详情失败');
						}
					},
					fail: (errors) => {
						console.log('评论详情请求失败:', errors);
						uni.$u.toast('网络连接失败');
					}
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.news-detail-container {
		min-height: 100vh;
		background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
		padding-bottom: 40rpx;
	}

	.news-detail {
		background: white;
		margin: 0;
		padding: 40rpx 30rpx;
		border-radius: 0 0 32rpx 32rpx;
		box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
		margin-bottom: 30rpx;
	}

	.news-title {
		font-size: 44rpx;
		font-weight: bold;
		color: #2c3e50;
		line-height: 1.4;
		margin-bottom: 30rpx;
		word-break: break-word;
	}

	.news-meta {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		margin-bottom: 30rpx;
		padding: 20rpx;
		background: linear-gradient(90deg, #f8f9fa 0%, #e9ecef 100%);
		border-radius: 16rpx;
	}

	.meta-item {
		display: flex;
		align-items: center;
		gap: 12rpx;

		.source {
			font-size: 28rpx;
			color: #ff6b35;
			font-weight: 500;
		}

		.time {
			font-size: 28rpx;
			color: #95a5a6;
		}
	}

	.news-image {
		margin-bottom: 30rpx;
		border-radius: 16rpx;
		overflow: hidden;
		box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
	}

	.news-content {
		.content-text {
			font-size: 32rpx;
			color: #34495e;
			line-height: 1.6;
			word-break: break-word;
			white-space: pre-wrap;
		}
	}

	.interaction-section {
		padding: 0 30rpx;
		margin-bottom: 30rpx;
	}

	.like-section {
		display: flex;
		justify-content: center;
		padding: 30rpx;
		background: white;
		border-radius: 24rpx;
		box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
	}

	.comment-section {
		padding: 0 30rpx;
	}

	.section-title {
		display: flex;
		align-items: center;
		gap: 16rpx;
		padding: 30rpx;
		background: white;
		border-radius: 24rpx 24rpx 0 0;
		box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
		margin-bottom: 0;

		text {
			font-size: 36rpx;
			font-weight: 600;
			color: #2c3e50;
		}
	}

	.comment-list {
		background: white;
		padding: 0 30rpx 30rpx;
		border-radius: 0 0 24rpx 24rpx;
		box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
	}

	.comment-item {
		padding: 30rpx 0;
		border-bottom: 1rpx solid #f1f2f6;

		&:last-child {
			border-bottom: none;
		}
	}

	.comment-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: 20rpx;
	}

	.user-info {
		display: flex;
		align-items: center;
		gap: 20rpx;
	}

	.user-details {
		display: flex;
		flex-direction: column;
		gap: 8rpx;

		.username {
			font-size: 30rpx;
			font-weight: 500;
			color: #2c3e50;
		}

		.comment-time {
			font-size: 24rpx;
			color: #95a5a6;
		}
	}

	.like-info {
		display: flex;
		align-items: center;
		gap: 8rpx;

		.like-count {
			font-size: 26rpx;
			color: #ff6b35;
			font-weight: 500;
		}
	}

	.comment-content {
		text {
			font-size: 30rpx;
			color: #34495e;
			line-height: 1.5;
			word-break: break-word;
		}
	}

	.load-more {
		padding: 30rpx;
		display: flex;
		justify-content: center;
		background: white;
		border-radius: 24rpx;
		box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
		margin-top: 20rpx;
	}

	.comment-loading {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 60rpx 30rpx;
		gap: 20rpx;
		background: white;
		border-radius: 24rpx;
		box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
		margin-top: 20rpx;

		text {
			font-size: 28rpx;
			color: #95a5a6;
		}
	}

	.no-comments {
		padding: 80rpx 30rpx;
		display: flex;
		justify-content: center;
		background: white;
		border-radius: 0 0 24rpx 24rpx;
		box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
	}

	/* 响应式设计 */
	@media screen and (max-width: 750rpx) {
		.news-meta {
			flex-direction: column;
			gap: 16rpx;
		}

		.comment-header {
			flex-direction: column;
			align-items: flex-start;
			gap: 16rpx;
		}

		.like-info {
			align-self: flex-end;
		}
	}
</style>
