
const whiteList = [
  "/pages/login/login",
  "/pages/register/register",
];
//白名单 不需要登录的页面路径组成的数组
function hasPermission(url) {
  // 在白名单中或有token，直接跳转
  if (whiteList.indexOf(url) !== -1 || uni.getStorageSync("token")) {
    return true;
  }
  return false;
}
// 通用拦截处理函数
function handleInterception(e, type) {
  // 保存目标URL，用于登录后跳转
  if (e.url !== "/pages/register/register" && e.url !== "/pages/login/login") {
    uni.setStorageSync("targeUrl", e.url);
  }
  
  console.log(`${type} 拦截:`, e.url);
  
  // 检查权限
  if (!hasPermission(e.url)) {
    console.log('无权限访问，跳转到登录页');
    uni.reLaunch({
      url: "/pages/login/login",
    });
    return false;
  }
  return true;
}

// 页面导航拦截
uni.addInterceptor("navigateTo", {
  invoke(e) {
    return handleInterception(e, 'navigateTo');
  },
  success(e) {
    // console.log('navigateTo success', e);
  },
});

// Tab切换拦截
uni.addInterceptor("switchTab", {
  invoke(e) {
    return handleInterception(e, 'switchTab');
  },
  success(e) {
    // console.log('switchTab success', e);
  },
});

// 重定向拦截
uni.addInterceptor("redirectTo", {
  invoke(e) {
    return handleInterception(e, 'redirectTo');
  },
  success(e) {
    // console.log('redirectTo success', e);
  },
});

// 重启动拦截
uni.addInterceptor("reLaunch", {
  invoke(e) {
    // 如果是跳转到登录页，则允许
    if (e.url === "/pages/login/login" || e.url === "/pages/register/register") {
      return true;
    }
    return handleInterception(e, 'reLaunch');
  },
  success(e) {
    // console.log('reLaunch success', e);
  },
});
// 补充，在h5模式下 浏览器 地址栏 输入地址切换路由 拦截
// const needLoginList = [
//     "path1",
//     "path2"
// ]
// let token= uni.getStorageSync("token")
// let locationUrl = window.location.split("/#")[1]
// if(needLoginList.includes(locationUrl)&&！token){
//     uni.navigateTo({
//         url:"loginPath"
//     })