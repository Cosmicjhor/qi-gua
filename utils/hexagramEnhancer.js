/**
 * 卦象数据增强工具
 * 用于为卦象数据补充完整的吉凶字段
 */

// 内置吉凶等级配置（原fortuneJudgmentTemplate.js的内容）
const FORTUNE_LEVELS = {
  GREAT_AUSPICIOUS: {
    name: '大吉',
    color: '#52c41a',
    icon: '✓',
    score: 90
  },
  AUSPICIOUS: {
    name: '吉',
    color: '#73d13d',
    icon: '✓',
    score: 70
  },
  NEUTRAL: {
    name: '中平',
    color: '#faad14',
    icon: '○',
    score: 50
  },
  MINOR_INAUSPICIOUS: {
    name: '小凶',
    color: '#ffa940',
    icon: '⚠',
    score: 30
  },
  INAUSPICIOUS: {
    name: '凶',
    color: '#ff4d4f',
    icon: '✗',
    score: 10
  },
  GREAT_INAUSPICIOUS: {
    name: '大凶',
    color: '#cf1322',
    icon: '☠',
    score: 0
  }
};

// 64卦吉凶配置（简化的主要卦象）
const HEXAGRAM_FORTUNE = {
  // 乾为天、地天泰、火天大有等
  '乾为天': 'GREAT_AUSPICIOUS',
  '地天泰': 'GREAT_AUSPICIOUS',
  '火天大有': 'GREAT_AUSPICIOUS',
  
  // 坤为地、地雷复、火地晋等
  '坤为地': 'AUSPICIOUS',
  '地雷复': 'AUSPICIOUS',
  '火地晋': 'AUSPICIOUS',
  
  // 天风姤、风地观、地泽临等
  '天风姤': 'NEUTRAL',
  '风地观': 'NEUTRAL',
  '地泽临': 'NEUTRAL',
  
  // 天山遁、山地剥、水雷屯等
  '天山遁': 'MINOR_INAUSPICIOUS',
  '山地剥': 'MINOR_INAUSPICIOUS',
  '水雷屯': 'MINOR_INAUSPICIOUS',
  
  // 天地否、天水讼、泽水困等
  '天地否': 'INAUSPICIOUS',
  '天水讼': 'INAUSPICIOUS',
  '泽水困': 'INAUSPICIOUS'
};

/**
 * 根据吉凶等级获取完整配置
 */
function getFortuneConfig(level) {
  switch (level) {
    case 'GREAT_AUSPICIOUS':
      return FORTUNE_LEVELS.GREAT_AUSPICIOUS;
    case 'AUSPICIOUS':
      return FORTUNE_LEVELS.AUSPICIOUS;
    case 'NEUTRAL':
      return FORTUNE_LEVELS.NEUTRAL;
    case 'MINOR_INAUSPICIOUS':
      return FORTUNE_LEVELS.MINOR_INAUSPICIOUS;
    case 'INAUSPICIOUS':
      return FORTUNE_LEVELS.INAUSPICIOUS;
    case 'GREAT_INAUSPICIOUS':
      return FORTUNE_LEVELS.GREAT_INAUSPICIOUS;
    default:
      return FORTUNE_LEVELS.NEUTRAL;
  }
}

/**
 * 为卦象数据补充吉凶字段和图片字段
 */
function enhanceHexagramData(hexagramName, hexagramData) {
  // 获取基础吉凶等级
  const baseLevel = HEXAGRAM_FORTUNE[hexagramName] || 'NEUTRAL';
  const fortuneConfigData = getFortuneConfig(baseLevel);
  
  // 八卦名称到图片路径的映射
  const trigramImageMap = {
    '乾': '/images/hexagrams/bagua-qian.png',
    '兑': '/images/hexagrams/bagua-dui.png',
    '离': '/images/hexagrams/bagua-li.png',
    '震': '/images/hexagrams/bagua-zhen.png',
    '巽': '/images/hexagrams/bagua-xun.png',
    '坎': '/images/hexagrams/bagua-kan.png',
    '艮': '/images/hexagrams/bagua-gen.png',
    '坤': '/images/hexagrams/bagua-kun.png'
  };
  
  // 获取上下卦图片
  const upperImage = trigramImageMap[hexagramData.upper] || trigramImageMap['乾'];
  const lowerImage = trigramImageMap[hexagramData.lower] || trigramImageMap['乾'];
  
  // 返回增强后的卦象数据
  return {
    ...hexagramData,
    fortuneLevel: baseLevel,
    fortuneName: fortuneConfigData.name,
    fortuneColor: fortuneConfigData.color,
    fortuneIcon: fortuneConfigData.icon,
    fortuneScore: fortuneConfigData.score,
    upperImage: hexagramData.upperImage || upperImage,
    lowerImage: hexagramData.lowerImage || lowerImage
  };
}

/**
 * 批量增强卦象数据
 */
function enhanceAllHexagrams(hexagrams) {
  const enhanced = {};
  
  for (const [name, data] of Object.entries(hexagrams)) {
    enhanced[name] = enhanceHexagramData(name, data);
  }
  
  return enhanced;
}

module.exports = {
  getFortuneConfig,
  enhanceHexagramData,
  enhanceAllHexagrams
};