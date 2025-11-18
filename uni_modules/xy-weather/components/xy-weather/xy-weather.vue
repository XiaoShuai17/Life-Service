<template>
	<view class="xy-weather">
		<!-- 温度 -->
		<view class="header">
			<view class="minwendu">空气质量：{{weatherData.quality || '优质'}}</view>
			<view class="wendu">{{weatherData.aqi || '0'}}</view>
			<view class="state">{{weatherData.area || '上海'}}&nbsp;&nbsp;PM2.5: {{weatherData.pm2_5 || '0'}}&nbsp;&nbsp;PM10: {{weatherData.pm10 || '0'}}</view>
		</view>
		
		<view class="body">
			<view class="box">
				<view class="riqi">{{weatherData.time ? weatherData.time.slice(5, 10) : ''}}</view>
				<view class="state">CO</view>
				<view class="wendu">{{weatherData.co || '0'}}</view>
			</view>
			<view class="box">
				<view class="riqi">{{weatherData.time ? weatherData.time.slice(5, 10) : ''}}</view>
				<view class="state">NO2</view>
				<view class="wendu">{{weatherData.no2 || '0'}}</view>
			</view>
			<view class="box">
				<view class="riqi">{{weatherData.time ? weatherData.time.slice(5, 10) : ''}}</view>
				<view class="state">O3</view>
				<view class="wendu">{{weatherData.o3 || '0'}}</view>
			</view>
			<view class="box">
				<view class="riqi">{{weatherData.time ? weatherData.time.slice(5, 10) : ''}}</view>
				<view class="state">SO2</view>
				<view class="wendu">{{weatherData.so2 || '0'}}</view>
			</view>
		</view>



	</view>
</template>
<script>
	export default {
		props: {
			weatherData: {
				type: Object,
				default: () => ({})
			}
		},
		data() {
			return {
				fromData: {}
			}
		},
		onLoad() {

		},
		filters: {
			predictDate(e) {
				return e.slice(5);
			}
		},
		mounted() {
			// 如果没有传入天气数据，则请求数据
			if (!this.weatherData || Object.keys(this.weatherData).length === 0) {
				this.onGetdata()
			}
		},
		methods: {
			// 请求数据
			async onGetdata() {
				let res = await uni.request({
					url: 'https://api.oioweb.cn/api/weather/GetWeather'
				});
				console.log(res.data)
				this.fromData = res.data.result;
			}
		}
	}
</script>
<style scoped lang="scss">
	.xy-weather {

		width: 100%;
		height: 300rpx;
		border-radius: 20rpx;
		background-image: linear-gradient(#86b6fc, #3a86fd);

		.header {
			position: relative;
			top: 30rpx;
			left: 50rpx;
			width: 600rpx;
			height: 300rpx;

			.minwendu{
				position: relative;
				text-align: center;
				color: #ffffff;
				line-height: 50px;
				font-weight: 600;
				font-size: 80rpx;
			}
			.wendu {
				position: relative;
				text-align: center;
				color: #ffffff;
				font-weight: 600;
				font-size: 80rpx;
			}

			.state {
				text-align: center;
				color: #ffffff;
				font-size: 50rpx;
				
			}
		}


		.body {
			margin-top: 60rpx;
			padding: 0 0 0 20rpx;

			.box {
				display: inline-block;
				margin-right: 19rpx;
				width: 74rpx;
				height: 130rpx;
				background: rgba(137, 184, 255, 1);
				border-radius: 20rpx;
			}


			.riqi {
				margin-top: 10rpx;
				font-size: 22rpx;
				color: #ffffff;
				text-align: center;
			}

			.state {
				font-size: 32rpx;
				color: #ffffff;
				font-weight: 600;
				text-align: center;
			}

			.wendu {
				position: relative;
				font-size: 25rpx;
				color: #ffffff;
				text-align: center;
			}

		}


	}
</style>