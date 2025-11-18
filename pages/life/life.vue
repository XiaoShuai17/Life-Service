<template>
	<view>
		<view>
			<image src="../../static/320.png" mode="aspectFill" class="image"></image>
		</view>
		
		<view class="bojing">
			
			<view class="huodong">
				<u-swiper :list="list3"></u-swiper>
			</view>
			
			<view class="service">
				<view class="header">
				<u-icon label="综合服务" labelSize="23px" size="32" name="../../static/mb.png"></u-icon>	
				</view>
				<view class="content">
					<view class="left">
						<text class="left-text">话费充值</text>
						<u-button type="primary" size="small" text="查看>" class="left-button" @click="topay"></u-button>
						<u--image :src="src" width="100px" height="100px" class="left-image"></u--image>
					</view>
					<view class="right">
						<view class="fw">
							<text class="fw-text">服务指南</text>
							<u-button type="primary" size="small" text="查看 >" class="fw-button" @click="toweather"></u-button>
							<u--image :src="fwsrc" width="60px" height="60px" class="fw-image"></u--image>
						</view>
						<view class="hd">
							<text class="hd-text">互动留言</text>
							<u-button type="primary" size="small" text="查看 >" class="hd-button"></u-button>
							<u--image :src="hdsrc" width="50px" height="50px" class="hd-image"></u--image>
						</view>
					</view>
				</view>
			</view>
			
			<view class="fire">
				<view class="fireheader">
				<u-icon label="热门活动" labelSize="23px" size="32" name="../../static/fire.png"></u-icon>	
				</view>
				<view class="image">
					<u--image :src="firesrc" width="100%" height="100px" class="hd-image"></u--image>
				</view>
			</view>
			
			<view class="life">
				<view class="lifeheader">
				<u-icon label="天气预报" labelSize="23px" size="32" name="../../static/mb.png"></u-icon>	
				</view>
				<xy-weather :weatherData="lifeList"></xy-weather>
			</view>
		</view>


	</view>
</template>

<script>
	export default {
		data() {
			return {
				blod:true,
				src:'../../static/xx.png',
				hdsrc:'../../static/hd.png',
				fwsrc:'../../static/07life.png',
				firesrc:'../../static/hym.png',
				list: [{
					imgUrl: 'https://shopimges.oss-cn-hangzhou.aliyuncs.com/mimi/bejing.jpg'
				}],
				list3: [
					'https://shopimges.oss-cn-hangzhou.aliyuncs.com/mimi/bendon.jpg',
					'https://shopimges.oss-cn-hangzhou.aliyuncs.com/mimi/bendon1.jpg'
				],
				listData: [],
				userInfo: null,
				lifeList: {},
			}
		},
		onLoad() {
			this.getlifeList()
		},
		
		
		onShow() {
			this.userInfo = uni.getStorageSync('userInfo');
		},
		methods: {
			topay(){
				uni.navigateTo({
					url:'/pages/life/phone'
				})
			},
			toweather(){
				uni.navigateTo({
					url:'/pages/life/weather'
				})
			},
			getlifeList() {
				uni.request({
					url: 'https://apis.tianapi.com/aqi/index?key=33f9a84cdbca413f671f904d529da17a&area=上海',
					method: "GET",
					header: {
						'Authorization': uni.getStorageSync("token")
					},
					success: (res) => {
						console.log('lifeList:', res);
						if (res.statusCode == 200) {
							if (res.data.code == 200) {
								this.lifeList = res.data.result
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
		},
			
			onadload(e) {
				console.log('广告数据加载成功');
			},
			onadclose(e) {
				console.log("onadclose", e);
			},
			onaderror(e) {
				// 广告加载失败
				console.log("onaderror: ", e.detail);
			}
		}
</script>

<style>
	.image {
		width: 100%;
		height: 35vh;
	}

	.bojing {
		background-color: #f7f7f7;
		padding: 20rpx;
		border-top-left-radius: 40rpx;
		border-top-right-radius: 40rpx;
		margin-top: -200rpx;
		position: relative;
		width: 94.8vw;
	}

	.grid-text {
		font-size: 24rpx;
		color: #545252;
	}

	.bode_y {
		padding: 10rpx 20rpx;
	}

	.huodong {
		margin-top: 30rpx;
		width: 100%;
		border-radius: 15rpx;
		box-shadow: 10rpx 10rpx 20rpx #bababa;
	}

	.service{
		margin-top: 20px;
		height: 170px;
		background-color: #ffffff;
		border-radius: 15px;
		box-shadow: 10rpx 10rpx 20rpx #e2e2e2;
		padding: 10px;
		.content{
			display: flex;
			margin-top: 5px;
			height: 130px;
			.left{
				width: 48%;
				margin-right: 4%;
				border-radius: 10px;
				background-color: #e4fffe;
				.left-text{
					position: absolute;
					margin: 20px;
					font-weight: 1000;
					size: 20px;
					color: #0fa7a2;
				}
				.left-image{
					position: relative;
					left: 80px;
					top: 40px;
				}
				.left-button{
					position: absolute;
					width: 70px;
					margin-top: 55px;
					margin-left: 20px;
					border-radius: 10px;
				}
			}
			.right{
				width: 48%;

				.hd{
					height: 45%;
					margin-top: 7%;
					border-radius: 10px;
					background-color: #e9e9ff;
					.hd-text{
						position: absolute;
						margin: 5px;
						font-weight: 1000;
						size: 20px;
						color: #0fa7a2;
					}
					.hd-image{
						position: relative;
						left: 100px;
						
					}
					.hd-button{
						position: absolute;
						width: 30px;
						height: 20px;
						margin-top: 30px;
						margin-left: 10px;
						border-radius: 10px;
					}
					
				}
				.fw{
					height: 45%; 
					border-radius: 10px;
					background-color: #ffc5bc;
					padding: 5px;
					.fw-text{
						position: absolute;
						margin: 5px;
						font-weight: 1000;
						size: 20px;
						color: #0fa7a2;
					}
					.fw-image{
						position: relative;
						left: 90px;
						
					}
					.fw-button{
						position: absolute;
						width: 30px;
						height: 20px;
						margin-top: 30px;
						margin-left: 10px;
						border-radius: 10px;
					}
				}
			}
		}
	}
	.fire{
		margin-top: 20px;
		height: 130px;
		background-color: #ffffff;
		border-radius: 15px;
		box-shadow: 10rpx 10rpx 20rpx #e2e2e2;
		padding: 10px;
		}
	.life{
		margin-top: 20px;
		height: 200px;
		background-color: #ffffff;
		border-radius: 15px;
		box-shadow: 10rpx 10rpx 20rpx #e2e2e2;
		padding: 10px;
		}
		.life-item{}
		.item-left{
			.time{
				font-size: 15px;
			}
		}
</style>
