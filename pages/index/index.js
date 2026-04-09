// pages/index/index.js
const liuyaoAlgorithm = require('../../utils/liuyaoAlgorithm.js');

Page({
  data: {
    showResult: false,
    isShaking: false,
    shakingPhase: 0,
    // 算法选择：true=优化算法，false=传统算法（摇钱取卦）
    useNewAlgorithm: true,
    // 正在摇的爻位数据
    shakingLines: [],
    // 最终卦象数据
    hexagramData: {
      originalHexagram: {},
      changedHexagram: {},
      lines: [],
      movingLines: [],
      movingLineCount: 0,
      interpretation: ''
    }
  },

  onLoad() {
    this.checkFortuneToday();
  },

  onShow() {
    this.checkFortuneToday();
  },

  // 检查今天是否已求签
  checkFortuneToday() {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const isFortuneToday = liuyaoAlgorithm.hasFortuneToday(dateStr);

    if (isFortuneToday) {
      this.showTodayHexagram(dateStr);
    }
  },

  // 显示今天的卦象
  showTodayHexagram(dateStr) {
    const history = wx.getStorageSync('fortuneHistory') || [];
    const todayHexagram = history.find(record => record.date === dateStr);

    if (todayHexagram) {
      this.setData({
        hexagramData: todayHexagram.hexagramData,
        showResult: true
      });
    }
  },

  // 摇钱取卦
  shakeFortune() {
    if (this.data.isShaking) return;

    this.setData({
      isShaking: true,
      showResult: false,
      shakingPhase: 0,
      shakingLines: [] // 清空之前的爻位数据
    });

    // 开始摇卦（分6次摇动，每次摇一个爻）
    setTimeout(() => {
      this.shakeLines(0);
    }, 300);
  },

  // 摇动爻位
  shakeLines(lineIndex) {
    if (lineIndex >= 6) {
      // 所有爻摇完，生成卦象
      setTimeout(() => {
        this.generateHexagram();
      }, 800);
      return;
    }

    // 更新摇钱阶段
    this.setData({
      shakingPhase: lineIndex + 1
    });

    // 生成当前爻的结果
    this.generateLine(lineIndex);
  },

  // 生成单个爻的结果
  generateLine(lineIndex) {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    
    // 先添加一个占位符，显示正在摇的状态
    const shakingLines = this.data.shakingLines.slice();
    if (shakingLines.length <= lineIndex) {
      shakingLines.push({
        type: '',
        isMoving: false,
        strength: '摇卦中...',
        image: '/images/lines/line-yang.png', // 默认图片
        coinResults: [],
        position: 6 - lineIndex,
        isShaking: true,
        isCompleted: false
      });
    }
    
    this.setData({
      shakingLines: shakingLines
    });
    
    // 300ms后生成实际结果（模拟摇钱过程）
    setTimeout(() => {
      // 使用算法生成单个爻
      const lineData = liuyaoAlgorithm.generateSingleLine(dateStr, lineIndex, this.data.useNewAlgorithm);
      
      // 更新爻位数据
      shakingLines[lineIndex] = {
        ...lineData,
        isShaking: false,
        isCompleted: true
      };
      
      this.setData({
        shakingLines: shakingLines
      });
      
      // 500ms后摇下一个爻（给用户看结果的时间）
      setTimeout(() => {
        this.shakeLines(lineIndex + 1);
      }, 500);
    }, 300);
  },

  // 生成卦象（使用已经摇出的爻数据）
  generateHexagram() {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    
    // 从shakingLines构建lines数组（移除动画相关字段）
    const lines = this.data.shakingLines.map(line => ({
      type: line.type,
      isMoving: line.isMoving,
      strength: line.strength,
      image: line.image,
      coinResults: line.coinResults,
      position: line.position
    }));
    
    // 使用算法构建完整卦象（传递已经生成的lines）
    let hexagramData;
    
    if (this.data.useNewAlgorithm) {
      // 使用优化算法，但传入已经生成的爻
      console.log('使用优化算法构建卦象');
      hexagramData = liuyaoAlgorithm.buildHexagramFromLines(dateStr, lines, true);
    } else {
      // 使用传统算法
      console.log('使用传统算法构建卦象');
      hexagramData = liuyaoAlgorithm.buildHexagramFromLines(dateStr, lines, false);
    }

    this.setData({
      hexagramData: hexagramData,
      showResult: true,
      isShaking: false,
      shakingPhase: 0,
      shakingLines: [] // 清空动画数据
    });

    // 保存到历史记录
    this.saveToHistory(hexagramData, dateStr);
  },

  // 保存到历史记录
  saveToHistory(hexagramData, dateStr) {
    let history = wx.getStorageSync('fortuneHistory') || [];

    // 移除今天的旧记录（如果有的话）
    history = history.filter(record => record.date !== dateStr);

    const record = {
      type: '六爻',
      hexagramData: hexagramData,
      date: dateStr,
      timestamp: Date.now()
    };
    history.unshift(record);

    // 最多保存30条记录
    if (history.length > 30) {
      history = history.slice(0, 30);
    }

    wx.setStorageSync('fortuneHistory', history);
  },

  // 查看详细解读
  viewDetail() {
    const hexagramData = this.data.hexagramData;
    wx.navigateTo({
      url: `/pages/result/result?hexagramData=${encodeURIComponent(JSON.stringify(hexagramData))}`
    });
  },

  // 切换算法
  toggleAlgorithm() {
    const newAlgorithm = !this.data.useNewAlgorithm;
    
    this.setData({
      useNewAlgorithm: newAlgorithm
    });
    
    // 显示提示
    const algorithmName = newAlgorithm ? '农历数字计算法' : '传统摇钱取卦法';
    wx.showToast({
      title: `已切换至${algorithmName}`,
      icon: 'success',
      duration: 1500
    });
    
    console.log(`算法已切换至: ${algorithmName}`);
  }
});
