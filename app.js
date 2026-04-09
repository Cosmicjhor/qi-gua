// app.js
App({
  onLaunch() {
    // 初始化本地存储
    if (!wx.getStorageSync('fortuneHistory')) {
      wx.setStorageSync('fortuneHistory', [])
    }
  }
})
