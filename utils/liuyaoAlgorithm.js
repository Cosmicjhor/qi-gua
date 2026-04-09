// 六爻摇签算法（精简修复版）
const liuyaoData = require('./liuyaoData.js');
const hexagramEnhancer = require('./hexagramEnhancer.js');

module.exports = {
  /**
   * 摇钱取卦生成卦象
   * @param {string} date - 日期字符串
   * @param {boolean} useOptimized - 是否使用优化算法（默认false保持兼容）
   * @returns {Object} 卦象信息
   */
  shakeFortune(date, useOptimized = false) {
    // 获取当天随机种子
    const seed = this.getDailySeed(date);

    // 生成六个爻（从下到上）
    const lines = [];
    let movingLineCount = 0;

    for (let i = 0; i < 6; i++) {
      // 每个爻摇三次钱币
      const coinResults = useOptimized 
        ? this.shakeCoinsOptimized(seed, i)
        : this.shakeCoins(seed, i);
      
      const line = useOptimized
        ? this.analyzeCoinResultOptimized(coinResults, seed + i)
        : this.analyzeCoinResult(coinResults, seed + i);

      // 记录动爻
      if (line.isMoving) {
        movingLineCount++;
      }

      // 保存爻的位置（从下到上：1-6）
      lines.push({
        ...line,
        position: 6 - i  // 初爻位置1，上爻位置6
      });
    }

    // 构建本卦
    const originalHexagram = this.buildHexagram(lines);
    // 构建变卦
    const changedHexagram = this.buildChangedHexagram(lines);

    // 获取卦象信息，提供默认值防止undefined
    const originalInfo = liuyaoData.HEXAGRAMS[originalHexagram.name] || {
      name: originalHexagram.name,
      upper: originalHexagram.upper,
      lower: originalHexagram.lower,
      symbol: '䷀',
      meaning: '卦辞待补充',
      explanation: '此卦象的解释信息正在完善中',
      fortune: ['运势平稳', '宜守不宜攻', '静待时机']
    };
    
    const changedInfo = liuyaoData.HEXAGRAMS[changedHexagram.name] || {
      name: changedHexagram.name,
      upper: changedHexagram.upper,
      lower: changedHexagram.lower,
      symbol: '䷀',
      meaning: '卦辞待补充',
      explanation: '此卦象的解释信息正在完善中',
      fortune: ['运势变化', '灵活应对', '把握机遇']
    };
    
    // 使用增强工具为卦象数据添加吉凶和图片字段
    const enhancedOriginalInfo = hexagramEnhancer.enhanceHexagramData(originalHexagram.name, originalInfo);
    const enhancedChangedInfo = hexagramEnhancer.enhanceHexagramData(changedHexagram.name, changedInfo);

    return {
      date: date,
      lines: lines,
      originalHexagram: {
        ...originalHexagram,
        ...enhancedOriginalInfo
      },
      changedHexagram: {
        ...changedHexagram,
        ...enhancedChangedInfo
      },
      movingLines: lines.filter(l => l.isMoving).map((l) => {
        const position = l.position;
        // 为动爻添加详细解释
        const detailedMeaning = liuyaoData.MOVING_LINE_DETAILED_MEANINGS[position];
        let detailedInfo = {};
        
        if (detailedMeaning) {
          detailedInfo = l.type === '阳' ? detailedMeaning.yang : detailedMeaning.yin;
        }

        return {
          position: position,
          ...l,
          detailedFortune: detailedInfo.fortune || '',
          detailedInterpretation: detailedInfo.interpretation || ''
        };
      }),
      movingLineCount: movingLineCount,
      interpretation: this.generateInterpretation(lines, originalInfo, changedInfo)
    };
  },

  /**
   * 优化版摇卦算法
   * @param {string} date - 日期字符串
   * @returns {Object} 卦象信息
   */
  shakeFortuneOptimized(date) {
    // 获取当天的随机种子
    const seed = this.getDailySeed(date);

    // 生成六个爻（从下到上）
    const lines = [];
    let movingLineCount = 0;

    for (let i = 0; i < 6; i++) {
      // 每个爻摇三次钱币，使用优化算法
      const coinResults = this.shakeCoinsOptimized(seed, i);
      const line = this.analyzeCoinResultOptimized(coinResults, seed + i);

      // 记录动爻
      if (line.isMoving) {
        movingLineCount++;
      }

      // 保存爻的位置（从下到上：1-6）
      lines.push({
        ...line,
        position: 6 - i  // 初爻位置1，上爻位置6
      });
    }

    // 构建本卦和变卦
    const originalHexagram = this.buildHexagram(lines);
    const changedHexagram = this.buildChangedHexagram(lines);

    // 获取卦象信息，提供默认值防止undefined
    const originalInfo = liuyaoData.HEXAGRAMS[originalHexagram.name] || {
      name: originalHexagram.name,
      upper: originalHexagram.upper,
      lower: originalHexagram.lower,
      symbol: '䷀',
      meaning: '卦辞待补充',
      explanation: '此卦象的解释信息正在完善中',
      fortune: ['运势平稳', '宜守不宜攻', '静待时机']
    };
    
    const changedInfo = liuyaoData.HEXAGRAMS[changedHexagram.name] || {
      name: changedHexagram.name,
      upper: changedHexagram.upper,
      lower: changedHexagram.lower,
      symbol: '䷀',
      meaning: '卦辞待补充',
      explanation: '此卦象的解释信息正在完善中',
      fortune: ['运势变化', '灵活应对', '把握机遇']
    };
    
    // 使用增强工具为卦象数据添加吉凶和图片字段
    const enhancedOriginalInfo = hexagramEnhancer.enhanceHexagramData(originalHexagram.name, originalInfo);
    const enhancedChangedInfo = hexagramEnhancer.enhanceHexagramData(changedHexagram.name, changedInfo);

    return {
      date: date,
      lines: lines,
      originalHexagram: {
        ...originalHexagram,
        ...enhancedOriginalInfo
      },
      changedHexagram: {
        ...changedHexagram,
        ...enhancedChangedInfo
      },
      movingLines: lines.filter(l => l.isMoving).map((l) => {
        const position = l.position;
        // 为动爻添加详细解释
        const detailedMeaning = liuyaoData.MOVING_LINE_DETAILED_MEANINGS[position];
        let detailedInfo = {};
        
        if (detailedMeaning) {
          detailedInfo = l.type === '阳' ? detailedMeaning.yang : detailedMeaning.yin;
        }

        return {
          position: position,
          ...l,
          detailedFortune: detailedInfo.fortune || '',
          detailedInterpretation: detailedInfo.interpretation || ''
        };
      }),
      movingLineCount: movingLineCount,
      interpretation: this.generateInterpretation(lines, originalInfo, changedInfo)
    };
  },

  // ================= 原有算法核心函数保持不变 =================
  
  /**
   * 获取每日随机种子
   * @param {string} date - 日期字符串
   * @returns {number} 随机种子
   */
  getDailySeed(date) {
    // 将日期转换为数字作为种子
    const [year, month, day] = date.split('-').map(Number);
    return year * 10000 + month * 100 + day;
  },

  /**
   * 根据种子生成随机数
   * @param {number} seed - 随机种子
   * @param {number} min - 最小值
   * @param {number} max - 最大值
   * @returns {number} 随机数
   */
  seededRandom(seed, min, max) {
    const x = Math.sin(seed++) * 10000;
    const random = x - Math.floor(x);
    return Math.floor(random * (max - min + 1)) + min;
  },

  /**
   * 摇钱币（传统算法）
   * @param {number} seed - 随机种子
   * @param {number} lineIndex - 爻的索引
   * @returns {Array} 三次投掷结果
   */
  shakeCoins(seed, lineIndex) {
    const results = [];
    for (let i = 0; i < 3; i++) {
      const random = this.seededRandom(seed, 0, 1, lineIndex, i);
      results.push(random);
    }
    return results;
  },

  /**
   * 分析钱币结果（传统算法）
   * @param {Array} coinResults - 三次投掷结果数组
   * @param {number} seed - 随机种子
   * @returns {Object} 爻的信息
   */
  analyzeCoinResult(coinResults, seed) {
    // 统计正面（1）的数量
    const yangCount = coinResults.filter(r => r === 1).length;
    
    // 确定爻的类型和是否为动爻
    let type = '';
    let isMoving = false;
    let strength = '';
    
    // 传统摇钱取卦规则
    if (yangCount === 3) {
      // 三阳：老阳（动爻）
      type = '阳';
      isMoving = true;
      strength = '老阳（动爻）';
    } else if (yangCount === 2) {
      // 二阳一阴：少阴
      type = '阴';
      strength = '少阴';
    } else if (yangCount === 1) {
      // 一阳二阴：少阳
      type = '阳';
      strength = '少阳';
    } else if (yangCount === 0) {
      // 三阴：老阴（动爻）
      type = '阴';
      isMoving = true;
      strength = '老阴（动爻）';
    }
    
    // 根据爻的类型设置图片
    let image = '';
    if (type === '阳') {
      image = isMoving 
        ? '/images/lines/line-yang-moving.png' 
        : '/images/lines/line-yang.png';
    } else {
      image = isMoving 
        ? '/images/lines/line-yin-moving.png' 
        : '/images/lines/line-yin.png';
    }
    
    return {
      type: type,
      isMoving: isMoving,
      strength: strength,
      image: image,
      coinResults: coinResults
    };
  },

  /**
   * 摇钱币（优化算法）
   * @param {number} seed - 随机种子
   * @param {number} lineIndex - 爻的索引
   * @returns {Array} 三次投掷结果
   */
  shakeCoinsOptimized(seed, lineIndex) {
    const results = [];
    for (let i = 0; i < 3; i++) {
      const randomValue = this.seededRandom(seed * 100 + lineIndex * 10 + i, 0, 100);
      results.push(randomValue < 50 ? 0 : 1);
    }
    return results;
  },

  /**
   * 分析钱币结果（优化算法）
   * @param {Array} coinResults - 三次投掷结果数组
   * @param {number} seed - 随机种子
   * @returns {Object} 爻的信息
   */
  analyzeCoinResultOptimized(coinResults, seed) {
    // 统计正面（1）的数量
    const yangCount = coinResults.filter(r => r === 1).length;
    
    // 确定爻的类型和是否为动爻（优化算法使用不同的概率分布）
    let type = '';
    let isMoving = false;
    let strength = '';
    
    // 优化算法：更接近传统概率分布
    if (yangCount === 3) {
      // 三阳：老阳（动爻）- 12.5%
      type = '阳';
      isMoving = true;
      strength = '老阳（动爻）';
    } else if (yangCount === 2) {
      // 二阳一阴：少阴 - 37.5%
      type = '阴';
      strength = '少阴';
    } else if (yangCount === 1) {
      // 一阳二阴：少阳 - 37.5%
      type = '阳';
      strength = '少阳';
    } else if (yangCount === 0) {
      // 三阴：老阴（动爻）- 12.5%
      type = '阴';
      isMoving = true;
      strength = '老阴（动爻）';
    }
    
    // 根据爻的类型设置图片
    let image = '';
    if (type === '阳') {
      image = isMoving 
        ? '/images/lines/line-yang-moving.png' 
        : '/images/lines/line-yang.png';
    } else {
      image = isMoving 
        ? '/images/lines/line-yin-moving.png' 
        : '/images/lines/line-yin.png';
    }
    
    return {
      type: type,
      isMoving: isMoving,
      strength: strength,
      image: image,
      coinResults: coinResults
    };
  },

  /**
   * 根据爻的类型获取单卦
   * @param {Array} lineTypes - 三个爻的类型数组
   * @returns {Object} 单卦信息
   */
  getTrigram(lineTypes) {
    const trigramMap = {
      '阳阳阳': { name: '乾', symbol: '☰', nature: '天', image: '/images/hexagrams/bagua-qian.png' },
      '阳阳阴': { name: '兑', symbol: '☱', nature: '泽', image: '/images/hexagrams/bagua-dui.png' },
      '阳阴阳': { name: '离', symbol: '☲', nature: '火', image: '/images/hexagrams/bagua-li.png' },
      '阳阴阴': { name: '震', symbol: '☳', nature: '雷', image: '/images/hexagrams/bagua-zhen.png' },
      '阴阳阳': { name: '巽', symbol: '☴', nature: '风', image: '/images/hexagrams/bagua-xun.png' },
      '阴阳阴': { name: '坎', symbol: '☵', nature: '水', image: '/images/hexagrams/bagua-kan.png' },
      '阴阴阳': { name: '艮', symbol: '☶', nature: '山', image: '/images/hexagrams/bagua-gen.png' },
      '阴阴阴': { name: '坤', symbol: '☷', nature: '地', image: '/images/hexagrams/bagua-kun.png' }
    };

    return trigramMap[lineTypes.join('')] || trigramMap['阴阴阴'];
  },

  /**
   * 构建卦象
   * @param {Array} lines - 六个爻
   * @returns {Object} 卦象信息
   */
  buildHexagram(lines) {
    // 下卦：初爻、二爻、三爻
    const lowerTrigram = this.getTrigram([
      lines[0].type,
      lines[1].type,
      lines[2].type
    ]);

    // 上卦：四爻、五爻、上爻
    const upperTrigram = this.getTrigram([
      lines[3].type,
      lines[4].type,
      lines[5].type
    ]);

    // 组合卦名
    const hexagramName = `${upperTrigram.name}${lowerTrigram.name}`;

    return {
      name: hexagramName,
      upper: upperTrigram.name,
      lower: lowerTrigram.name,
      symbol: `${upperTrigram.symbol}${lowerTrigram.symbol}`,
      lines: lines,
      upperImage: upperTrigram.image,
      lowerImage: lowerTrigram.image
    };
  },

  /**
   * 构建变卦
   * @param {Array} lines - 六个爻
   * @returns {Object} 变卦信息
   */
  buildChangedHexagram(lines) {
    // 动爻阴阳转换
    const changedLines = lines.map(line => {
      const newType = line.isMoving ? (line.type === '阳' ? '阴' : '阳') : line.type;
      return {
        ...line,
        type: newType,
        // 变卦中的爻不再是动爻
        isMoving: false,
        // 更新图片
        image: newType === '阳' ? '/images/lines/line-yang.png' : '/images/lines/line-yin.png'
      };
    });

    // 构建变卦
    const lowerTrigram = this.getTrigram([
      changedLines[0].type,
      changedLines[1].type,
      changedLines[2].type
    ]);

    const upperTrigram = this.getTrigram([
      changedLines[3].type,
      changedLines[4].type,
      changedLines[5].type
    ]);

    const hexagramName = `${upperTrigram.name}${lowerTrigram.name}`;

    return {
      name: hexagramName,
      upper: upperTrigram.name,
      lower: lowerTrigram.name,
      symbol: `${upperTrigram.symbol}${lowerTrigram.symbol}`,
      lines: changedLines,
      upperImage: upperTrigram.image,
      lowerImage: lowerTrigram.image
    };
  },

  /**
   * 生成卦象解读
   * @param {Array} lines - 六个爻
   * @param {Object} originalInfo - 本卦信息
   * @param {Object} changedInfo - 变卦信息
   * @returns {string} 解读文本
   */
  generateInterpretation(lines, originalInfo, changedInfo) {
    let interpretation = '';

    // 本卦信息
    interpretation += `【本卦】${originalInfo.name}\n`;
    interpretation += `卦辞：${originalInfo.meaning}\n`;
    interpretation += `解释：${originalInfo.explanation}\n\n`;

    // 爻位信息
    const movingLines = lines.filter(l => l.isMoving);
    if (movingLines.length > 0) {
      interpretation += `【动爻分析】\n`;
      
      for (let i = 0; i < movingLines.length; i++) {
        const line = movingLines[i];
        const position = line.position;
        const positionInfo = liuyaoData.LINE_MEANINGS[position];
        const movingMeaning = liuyaoData.MOVING_LINE_MEANINGS[line.type === '阳' ? 'yang' : 'yin'];
        
        // 获取详细动爻解释
        const detailedMeaning = liuyaoData.MOVING_LINE_DETAILED_MEANINGS[position];
        let detailedInterpretation = '';
        
        if (detailedMeaning) {
          const lineDetail = line.type === '阳' ? detailedMeaning.yang : detailedMeaning.yin;
          if (lineDetail) {
            detailedInterpretation = `吉凶：${lineDetail.fortune}\n  解释：${lineDetail.interpretation}`;
          }
        }

        interpretation += `• 第${position}爻（${positionInfo.position}）：${line.strength}\n`;
        interpretation += `  爻位含义：${positionInfo.meaning}\n`;
        if (detailedInterpretation) {
          interpretation += `  ${detailedInterpretation}\n`;
        } else {
          interpretation += `  ${movingMeaning.meaning}\n`;
        }
      }
      
      interpretation += `\n`;
    }

    // 变卦信息（如果有动爻）
    if (movingLines.length > 0) {
      interpretation += `【变卦】${changedInfo.name}\n`;
      interpretation += `卦辞：${changedInfo.meaning}\n`;
      interpretation += `解释：${changedInfo.explanation}\n`;
    }

    return interpretation;
  },

  /**
   * 为卦象数据添加吉凶判断（简化版）
   * @param {Object} hexagramData - 原始卦象数据
   * @returns {Object} 添加了吉凶判断的卦象数据
   */
  addFortuneJudgment(hexagramData) {
    try {
      // 简化的吉凶判断逻辑
      const hexagramName = hexagramData.originalHexagram.name;
      
      // 基础吉凶等级（简化）
      let fortuneLevel = 'NEUTRAL';
      let fortuneName = '中平';
      let fortuneColor = '#faad14';
      let fortuneIcon = '○';
      let fortuneScore = 50;
      
      // 简化的吉凶判断规则
      if (hexagramName.includes('乾为天') || hexagramName.includes('地天泰')) {
        fortuneLevel = 'GREAT_AUSPICIOUS';
        fortuneName = '大吉';
        fortuneColor = '#52c41a';
        fortuneIcon = '✓';
        fortuneScore = 90;
      } else if (hexagramName.includes('坤为地') || hexagramName.includes('地雷复')) {
        fortuneLevel = 'AUSPICIOUS';
        fortuneName = '吉';
        fortuneColor = '#73d13d';
        fortuneIcon = '✓';
        fortuneScore = 70;
      } else if (hexagramName.includes('天山遁') || hexagramName.includes('水雷屯')) {
        fortuneLevel = 'MINOR_INAUSPICIOUS';
        fortuneName = '小凶';
        fortuneColor = '#ffa940';
        fortuneIcon = '⚠';
        fortuneScore = 30;
      } else if (hexagramName.includes('天地否') || hexagramName.includes('泽水困')) {
        fortuneLevel = 'IN AUSPICIOUS';
        fortuneName = '凶';
        fortuneColor = '#ff4d4f';
        fortuneIcon = '✗';
        fortuneScore = 10;
      }
      
      // 如果有动爻，稍微调整吉凶
      if (hexagramData.movingLineCount > 0) {
        const adjustment = Math.min(20, hexagramData.movingLineCount * 5);
        fortuneScore = Math.max(0, Math.min(100, fortuneScore - adjustment));
      }
      
      const judgmentResult = {
        level: fortuneLevel,
        name: fortuneName,
        color: fortuneColor,
        icon: fortuneIcon,
        score: fortuneScore,
        description: `${fortuneName}，运势${fortuneScore}分`
      };
      
      // 合并吉凶信息到卦象数据
      return {
        ...hexagramData,
        fortuneJudgment: judgmentResult,
        fortuneAnalysis: '根据卦象和动爻综合分析',
        fortuneInterpretation: '此卦显示当前运势状况',
        
        // 为方便使用，也在originalHexagram中保留基础吉凶信息
        originalHexagram: {
          ...hexagramData.originalHexagram,
          fortuneLevel: hexagramData.originalHexagram.fortuneLevel || fortuneLevel,
          fortuneName: hexagramData.originalHexagram.fortuneName || fortuneName,
          fortuneColor: hexagramData.originalHexagram.fortuneColor || fortuneColor,
          fortuneIcon: hexagramData.originalHexagram.fortuneIcon || fortuneIcon,
          fortuneScore: hexagramData.originalHexagram.fortuneScore || fortuneScore
        }
      };
    } catch (error) {
      console.error('吉凶判断失败:', error);
      
      // 返回默认吉凶信息
      return {
        ...hexagramData,
        fortuneJudgment: {
          level: 'NEUTRAL',
          name: '中平',
          color: '#faad14',
          icon: '○',
          score: 50,
          description: '吉凶判断失败，默认中平'
        },
        originalHexagram: {
          ...hexagramData.originalHexagram,
          fortuneLevel: 'NEUTRAL',
          fortuneName: '中平',
          fortuneColor: '#faad14',
          fortuneIcon: '○',
          fortuneScore: 50
        }
      };
    }
  },

  /**
   * 快速吉凶判断（简化版）
   * @param {string} hexagramName - 卦象名称
   * @param {number} movingLineCount - 动爻数量
   * @returns {Object} 吉凶信息
   */
  quickFortuneJudge(hexagramName, movingLineCount = 0) {
    // 简化的吉凶判断
    let fortuneLevel = 'NEUTRAL';
    let fortuneName = '中平';
    let fortuneColor = '#faad14';
    let fortuneIcon = '○';
    let fortuneScore = 50;
    
    // 简化的吉凶判断规则
    if (hexagramName.includes('乾为天') || hexagramName.includes('地天泰')) {
      fortuneLevel = 'GREAT_AUSPICIOUS';
      fortuneName = '大吉';
      fortuneColor = '#52c41a';
      fortuneIcon = '✓';
      fortuneScore = 90;
    } else if (hexagramName.includes('坤为地') || hexagramName.includes('地雷复')) {
      fortuneLevel = 'AUSPICIOUS';
      fortuneName = '吉';
      fortuneColor = '#73d13d';
      fortuneIcon = '✓';
      fortuneScore = 70;
    } else if (hexagramName.includes('天山遁') || hexagramName.includes('水雷屯')) {
      fortuneLevel = 'MINOR_INAUSPICIOUS';
      fortuneName = '小凶';
      fortuneColor = '#ffa940';
      fortuneIcon = '⚠';
      fortuneScore = 30;
    } else if (hexagramName.includes('天地否') || hexagramName.includes('泽水困')) {
      fortuneLevel = 'INAUSPICIOUS';
      fortuneName = '凶';
      fortuneColor = '#ff4d4f';
      fortuneIcon = '✗';
      fortuneScore = 10;
    }
    
    // 动爻调整
    if (movingLineCount > 0) {
      const adjustment = Math.min(20, movingLineCount * 5);
      fortuneScore = Math.max(0, Math.min(100, fortuneScore - adjustment));
    }
    
    return {
      level: fortuneLevel,
      name: fortuneName,
      color: fortuneColor,
      icon: fortuneIcon,
      score: fortuneScore,
      description: `${fortuneName}，运势${fortuneScore}分`
    };
  },

  /**
   * 获取算法版本信息
   * @returns {Object} 版本信息
   */
  getAlgorithmInfo() {
    return {
      algorithm: {
        name: '传统摇钱取卦法',
        description: '基于三枚钱币投掷的六爻占卜算法',
        features: ['随机投掷', '六爻构建', '本卦变卦', '动爻分析']
      }
    };
  },

  /**
   * 获取吉凶配置信息
   * @returns {Object} 配置信息
   */
  getFortuneConfig() {
    return {
      levels: {
        GREAT_AUSPICIOUS: { name: '大吉', color: '#52c41a', icon: '✓', score: 90 },
        AUSPICIOUS: { name: '吉', color: '#73d13d', icon: '✓', score: 70 },
        NEUTRAL: { name: '中平', color: '#faad14', icon: '○', score: 50 },
        MINOR_INAUSPICIOUS: { name: '小凶', color: '#ffa940', icon: '⚠', score: 30 },
        INAUSPICIOUS: { name: '凶', color: '#ff4d4f', icon: '✗', score: 10 },
        GREAT_INAUSPICIOUS: { name: '大凶', color: '#cf1322', icon: '☠', score: 0 }
      }
    };
  },

  /**
   * 根据已有的爻数据构建卦象
   * @param {string} dateStr - 日期字符串
   * @param {Array} lines - 六个爻的数据
   * @param {boolean} useOptimized - 是否使用优化算法（用于一致性检查）
   * @returns {Object} 完整的卦象信息
   */
  buildHexagramFromLines(dateStr, lines, useOptimized = false) {
    // 确保有6个爻
    if (!lines || lines.length !== 6) {
      console.error('爻数据不完整，需要6个爻');
      // 返回默认卦象或重新生成
      return this.shakeFortune(dateStr, useOptimized);
    }
    
    // 计算动爻数量
    const movingLineCount = lines.filter(l => l.isMoving).length;
    
    // 构建本卦和变卦
    const originalHexagram = this.buildHexagram(lines);
    const changedHexagram = this.buildChangedHexagram(lines);
    
    // 获取卦象信息，提供默认值防止undefined
    const originalInfo = liuyaoData.HEXAGRAMS[originalHexagram.name] || {
      name: originalHexagram.name,
      upper: originalHexagram.upper,
      lower: originalHexagram.lower,
      symbol: '䷀',
      meaning: '卦辞待补充',
      explanation: '此卦象的解释信息正在完善中',
      fortune: ['运势平稳', '宜守不宜攻', '静待时机']
    };
    
    const changedInfo = liuyaoData.HEXAGRAMS[changedHexagram.name] || {
      name: changedHexagram.name,
      upper: changedHexagram.upper,
      lower: changedHexagram.lower,
      symbol: '䷀',
      meaning: '卦辞待补充',
      explanation: '此卦象的解释信息正在完善中',
      fortune: ['运势变化', '灵活应对', '把握机遇']
    };
    
    // 使用增强工具为卦象数据添加吉凶和图片字段
    const enhancedOriginalInfo = hexagramEnhancer.enhanceHexagramData(originalHexagram.name, originalInfo);
    const enhancedChangedInfo = hexagramEnhancer.enhanceHexagramData(changedHexagram.name, changedInfo);
    
    // 构建动爻详细解释
    const movingLines = lines.filter(l => l.isMoving).map((l) => {
      const position = l.position;
      const detailedMeaning = liuyaoData.MOVING_LINE_DETAILED_MEANINGS[position];
      let detailedInfo = {};
      
      if (detailedMeaning) {
        detailedInfo = l.type === '阳' ? detailedMeaning.yang : detailedMeaning.yin;
      }

      return {
        position: position,
        ...l,
        detailedFortune: detailedInfo.fortune || '',
        detailedInterpretation: detailedInfo.interpretation || ''
      };
    });
    
    return {
      date: dateStr,
      lines: lines,
      originalHexagram: {
        ...originalHexagram,
        ...enhancedOriginalInfo
      },
      changedHexagram: {
        ...changedHexagram,
        ...enhancedChangedInfo
      },
      movingLines: movingLines,
      movingLineCount: movingLineCount,
      interpretation: this.generateInterpretation(lines, originalInfo, changedInfo)
    };
  },

  /**
   * 生成单个爻的结果
   * @param {string} dateStr - 日期字符串
   * @param {number} lineIndex - 爻的索引（0-5，0=初爻，5=上爻）
   * @param {boolean} useOptimized - 是否使用优化算法
   * @returns {Object} 单个爻的信息
   */
  generateSingleLine(dateStr, lineIndex, useOptimized = false) {
    // 获取随机种子
    const seed = this.getDailySeed(dateStr);
    
    // 根据算法选择摇钱方式
    let coinResults;
    let line;
    
    if (useOptimized) {
      coinResults = this.shakeCoinsOptimized(seed, lineIndex);
      line = this.analyzeCoinResultOptimized(coinResults, seed + lineIndex);
    } else {
      coinResults = this.shakeCoins(seed, lineIndex);
      line = this.analyzeCoinResult(coinResults, seed + lineIndex);
    }
    
    // 计算爻的位置（从下到上：1-6）
    const position = 6 - lineIndex;
    
    return {
      type: line.type,
      isMoving: line.isMoving,
      strength: line.strength,
      image: line.image,
      coinResults: coinResults,
      position: position,
      isShaking: true,  // 正在摇的状态
      isCompleted: false // 初始未完成
    };
  },

  /**
   * 检查今天是否已求签
   * @param {string} dateStr - 日期字符串
   * @returns {boolean} 是否已求签
   */
  hasFortuneToday(dateStr) {
    // 注意：这个函数需要在页面上下文中调用，因为它需要访问wx.getStorageSync
    // 在实际使用中，页面应该将历史记录传递给这个函数
    try {
      // 如果不在小程序环境中，返回false
      if (typeof wx === 'undefined' || !wx.getStorageSync) {
        return false;
      }
      const history = wx.getStorageSync('fortuneHistory') || [];
      return history.some(record => record.date === dateStr);
    } catch (error) {
      console.error('检查今日签文失败:', error);
      return false;
    }
  }
};