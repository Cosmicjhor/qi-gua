// pages/result/result.js
const liuyaoData = require('../../utils/liuyaoData.js');

Page({
  data: {
    hexagramData: {
      originalHexagram: {},
      changedHexagram: {},
      lines: [],
      movingLines: [],
      movingLineCount: 0,
      interpretation: ''
    },
    showOriginal: true
  },

  onLoad(options) {
    // 从页面参数获取六爻数据
    if (options.hexagramData) {
      try {
        const hexagramData = JSON.parse(decodeURIComponent(options.hexagramData));
        this.setData({ hexagramData });
      } catch (error) {
        console.error('解析六爻数据失败:', error);
        wx.showToast({
          title: '数据加载失败',
          icon: 'error'
        });
        // 返回首页
        setTimeout(() => {
          wx.switchTab({
            url: '/pages/index/index'
          });
        }, 1500);
      }
    } else {
      wx.showToast({
        title: '数据不存在',
        icon: 'error'
      });
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/index/index'
        });
      }, 1500);
    }
  },

  // 切换本卦/变卦
  toggleHexagram() {
    this.setData({
      showOriginal: !this.data.showOriginal
    });
  },

  // 分享签文
  shareFortune() {
    const { hexagramData } = this.data;
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
  },

  // 返回首页
  goHome() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  },

  // 分享给好友
  onShareAppMessage() {
    const { hexagramData } = this.data;
    return {
      title: `我占卜到了【${hexagramData.originalHexagram.name}】`,
      path: '/pages/index/index',
      imageUrl: ''
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    const { hexagramData } = this.data;
    return {
      title: `我占卜到了【${hexagramData.originalHexagram.name}】`,
      query: '',
      imageUrl: ''
    };
  }
});
