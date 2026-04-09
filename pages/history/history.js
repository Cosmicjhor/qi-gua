// pages/history/history.js
Page({
  data: {
    historyList: [],
    totalCount: 0,
    movingLineCount: 0
  },

  onLoad() {
    this.loadHistory();
  },

  onShow() {
    this.loadHistory();
  },

  // 加载历史记录
  loadHistory() {
    const history = wx.getStorageSync('fortuneHistory') || [];

    // 统计总次数和动爻总数
    const totalCount = history.length;
    let movingLineCount = 0;
    history.forEach(item => {
      if (item.type === '六爻' && item.hexagramData) {
        movingLineCount += item.hexagramData.movingLineCount || 0;
      }
    });

    this.setData({
      historyList: history,
      totalCount: totalCount,
      movingLineCount: movingLineCount
    });
  },

  // 查看详情
  viewDetail(e) {
    const item = e.currentTarget.dataset.item;

    if (item.type === '六爻' && item.hexagramData) {
      // 跳转到六爻详情页
      wx.navigateTo({
        url: `/pages/result/result?hexagramData=${encodeURIComponent(JSON.stringify(item.hexagramData))}`
      });
    } else if (item.type === '六爻') {
      // 六爻数据不存在
      wx.showToast({
        title: '六爻数据不存在',
        icon: 'error'
      });
    } else {
      // 旧版签文，显示提示
      wx.showToast({
        title: '旧版签文暂不支持查看',
        icon: 'none'
      });
    }
  },

  // 清空历史记录
  clearHistory() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有历史记录吗？此操作不可撤销。',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('fortuneHistory');
          this.loadHistory();
          wx.showToast({
            title: '已清空',
            icon: 'success'
          });
        }
      }
    });
  }
});
