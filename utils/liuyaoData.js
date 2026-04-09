// 六爻数据定义

// 八卦基础信息
const BAGUA = {
  '乾': {
    symbol: '☰',
    nature: '天',
    attributes: ['健', '刚', '父'],
    direction: '西北',
    season: '秋冬',
    number: 1
  },
  '兑': {
    symbol: '☱',
    nature: '泽',
    attributes: ['悦', '说', '少女'],
    direction: '西',
    season: '秋',
    number: 2
  },
  '离': {
    symbol: '☲',
    nature: '火',
    attributes: ['丽', '附', '中女'],
    direction: '南',
    season: '夏',
    number: 3
  },
  '震': {
    symbol: '☳',
    nature: '雷',
    attributes: ['动', '起', '长男'],
    direction: '东',
    season: '春',
    number: 4
  },
  '巽': {
    symbol: '☴',
    nature: '风',
    attributes: ['入', '柔', '长女'],
    direction: '东南',
    season: '春末夏初',
    number: 5
  },
  '坎': {
    symbol: '☵',
    nature: '水',
    attributes: ['陷', '润', '中男'],
    direction: '北',
    season: '冬',
    number: 6
  },
  '艮': {
    symbol: '☶',
    nature: '山',
    attributes: ['止', '静', '少男'],
    direction: '东北',
    season: '冬末春初',
    number: 7
  },
  '坤': {
    symbol: '☷',
    nature: '地',
    attributes: ['顺', '柔', '母'],
    direction: '西南',
    season: '夏末秋初',
    number: 8
  }
};

// 64卦完整定义
const HEXAGRAMS = {
  // 乾卦系
  '乾为天': {
    upper: '乾',
    lower: '乾',
    symbol: '䷀',
    meaning: '元亨利贞',
    explanation: '天行健，君子以自强不息。此时运势强劲，适合积极进取，但要刚健有度，避免过刚。',
    fortune: ['事业有成', '财源广进', '婚姻美满', '健康平安'],
    fortuneLevel: 'GREAT_AUSPICIOUS',
    fortuneName: '大吉',
    fortuneColor: '#52c41a',
    fortuneIcon: '⭐',
    fortuneScore: 95,
    upperImage: '/images/hexagrams/bagua-qian.png',
    lowerImage: '/images/hexagrams/bagua-qian.png'
  },
  '天风姤': {
    upper: '乾',
    lower: '巽',
    symbol: '䷫',
    meaning: '女壮，勿用取女',
    explanation: '阴阳相遇，需谨慎处理人际关系。适合开拓新领域，但要注意防范小人。',
    fortune: ['机遇并存', '需防小人', '宜守不宜攻', '以柔克刚'],
    fortuneLevel: 'NEUTRAL',
    fortuneName: '中平',
    fortuneColor: '#faad14',
    fortuneIcon: '○',
    fortuneScore: 50
  },
  '天山遁': {
    upper: '乾',
    lower: '艮',
    symbol: '䷠',
    meaning: '遁亨，小利贞',
    explanation: '时势不利，宜退守避让。韬光养晦，等待时机。',
    fortune: ['宜退守', '静待时机', '避祸远灾', '保重身体'],
    fortuneLevel: 'MINOR_INAUSPICIOUS',
    fortuneName: '小凶',
    fortuneColor: '#ffa940',
    fortuneIcon: '⚠',
    fortuneScore: 30
  },
  '天地否': {
    upper: '乾',
    lower: '坤',
    symbol: '䷋',
    meaning: '否之匪人，不利君子贞',
    explanation: '天地不交，上下不通。此时事事不顺，宜静不宜动，忍耐等待。',
    fortune: ['诸事不利', '宜静守', '忍耐等待', '防止破财'],
    fortuneLevel: 'IN AUSPICIOUS',
    fortuneName: '凶',
    fortuneColor: '#ff4d4f',
    fortuneIcon: '✗',
    fortuneScore: 15
  },
  '风地观': {
    upper: '巽',
    lower: '坤',
    symbol: '䷓',
    meaning: '盥而不荐，有孚颙若',
    explanation: '观察时机，审时度势。适合观察学习，不宜急进。',
    fortune: ['宜观察', '学习为宜', '静观其变', '把握时机'],
    fortuneLevel: 'NEUTRAL',
    fortuneName: '中平',
    fortuneColor: '#faad14',
    fortuneIcon: '○',
    fortuneScore: 50
  },
  '山地剥': {
    upper: '艮',
    lower: '坤',
    symbol: '䷖',
    meaning: '剥，不利有攸往',
    explanation: '阴盛阳衰，剥落之象。此时宜退守自保，切忌冒进。',
    fortune: ['宜退守', '保本为上', '防损失', '谨慎行事']
  },
  '火地晋': {
    upper: '离',
    lower: '坤',
    symbol: '䷢',
    meaning: '晋，康侯用锡马蕃庶',
    explanation: '旭日东升，光明普照。运势渐旺，适合进取，但需脚踏实地。',
    fortune: ['运势渐升', '前途光明', '积极进取', '脚踏实地']
  },
  '火天大有': {
    upper: '离',
    lower: '乾',
    symbol: '䷍',
    meaning: '元亨',
    explanation: '如日中天，大有可为。事业财运极佳，但要谦虚谨慎。',
    fortune: ['事业有成', '财运亨通', '谦虚受益', '大展宏图']
  },
  
  // 坤卦系
  '坤为地': {
    upper: '坤',
    lower: '坤',
    symbol: '䷁',
    meaning: '元亨，利牝马之贞',
    explanation: '地势坤，君子以厚德载物。宜守不宜攻，以柔克刚。',
    fortune: ['宜守成', '厚德载物', '稳健发展', '贵人相助'],
    fortuneLevel: 'AUSPICIOUS',
    fortuneName: '吉',
    fortuneColor: '#73d13d',
    fortuneIcon: '✓',
    fortuneScore: 70,
    upperImage: '/images/hexagrams/bagua-kun.png',
    lowerImage: '/images/hexagrams/bagua-kun.png'
  },
  '地雷复': {
    upper: '坤',
    lower: '震',
    symbol: '䷗',
    meaning: '复亨，出入无疾',
    explanation: '一阳来复，生机再现。适合重新开始，把握机遇。',
    fortune: ['生机再现', '重新开始', '把握机遇', '否极泰来']
  },
  '地泽临': {
    upper: '坤',
    lower: '兑',
    symbol: '䷒',
    meaning: '临，元亨利贞',
    explanation: '居高临下，时运将至。适合积极行动，但要准备充分。',
    fortune: ['时运将至', '积极行动', '准备充分', '把握良机']
  },
  '地天泰': {
    upper: '坤',
    lower: '乾',
    symbol: '䷊',
    meaning: '小往大来，吉亨',
    explanation: '天地交泰，万事顺遂。此时大吉，可以放心进取。',
    fortune: ['万事顺遂', '大吉大利', '积极进取', '心想事成'],
    fortuneLevel: 'GREAT_AUSPICIOUS',
    fortuneName: '大吉',
    fortuneColor: '#52c41a',
    fortuneIcon: '✓',
    fortuneScore: 90
  },
  '雷天大壮': {
    upper: '震',
    lower: '乾',
    symbol: '䷡',
    meaning: '利贞',
    explanation: '雷动天行，气势恢宏。运势强劲，但不可过度。',
    fortune: ['气势恢宏', '运势强劲', '适度进取', '避免过度']
  },
  '泽天夬': {
    upper: '兑',
    lower: '乾',
    symbol: '䷪',
    meaning: '扬于王庭，孚号',
    explanation: '决断之时，需果断决策。但要谨慎行事，避免冲动。',
    fortune: ['决断之时', '果断决策', '谨慎行事', '避免冲动']
  },
  '水天需': {
    upper: '坎',
    lower: '乾',
    symbol: '䷄',
    meaning: '有孚，光亨，贞吉',
    explanation: '云上于天，等待时机。耐心等待，必有收获。',
    fortune: ['等待时机', '耐心守候', '必有收获', '积蓄力量']
  },
  '水地比': {
    upper: '坎',
    lower: '坤',
    symbol: '䷇',
    meaning: '吉，原筮元永贞',
    explanation: '比卦相亲，团结互助。适合合作，但需谨慎择友。',
    fortune: ['团结互助', '合作共赢', '谨慎择友', '和谐相处']
  },
  
  // 震卦系
  '震为雷': {
    upper: '震',
    lower: '震',
    symbol: '䷲',
    meaning: '亨，震来虩虩',
    explanation: '雷声震动，惊醒世人。适合振作精神，迎接挑战。',
    fortune: ['振作精神', '迎接挑战', '化险为夷', '把握机遇']
  },
  '雷地豫': {
    upper: '震',
    lower: '坤',
    symbol: '䷏',
    meaning: '利建侯行师',
    explanation: '雷出地奋，豫悦之时。适合开展行动，但要准备充分。',
    fortune: ['豫悦之时', '开展行动', '准备充分', '把握时机']
  },
  '雷水解': {
    upper: '震',
    lower: '坎',
    symbol: '䷧',
    meaning: '利西南，无所往',
    explanation: '雷雨作解，困难解除。适合解决难题，消除障碍。',
    fortune: ['困难解除', '消除障碍', '化险为夷', '问题得解']
  },
  '雷风恒': {
    upper: '震',
    lower: '巽',
    symbol: '䷟',
    meaning: '亨，无咎，利贞',
    explanation: '雷风相薄，恒久之象。持之以恒，必有收获。',
    fortune: ['持之以恒', '坚持到底', '必有收获', '稳扎稳打']
  },
  '地风升': {
    upper: '坤',
    lower: '巽',
    symbol: '䷭',
    meaning: '元亨，用见大人',
    explanation: '地中生木，步步高升。运势上升，适合进取。',
    fortune: ['步步高升', '运势上升', '积极进取', '大展宏图']
  },
  '水风井': {
    upper: '坎',
    lower: '巽',
    symbol: '䷯',
    meaning: '改邑不改井',
    explanation: '木上有水，井养不穷。适合积累资源，长期经营。',
    fortune: ['积累资源', '长期经营', '稳步发展', '厚积薄发']
  },
  '泽风大过': {
    upper: '兑',
    lower: '巽',
    symbol: '䷛',
    meaning: '栋桡，利有攸往',
    explanation: '泽灭木，大为过。行动需谨慎，避免过度。',
    fortune: ['谨慎行事', '避免过度', '适度而为', '以柔克刚']
  },
  '泽雷随': {
    upper: '兑',
    lower: '震',
    symbol: '䷐',
    meaning: '元亨利贞，无咎',
    explanation: '泽中有雷，随之则安。顺应时势，灵活应变。',
    fortune: ['顺应时势', '灵活应变', '因势利导', '与时俱进']
  },
  
  // 巽卦系
  '巽为风': {
    upper: '巽',
    lower: '巽',
    symbol: '䷸',
    meaning: '小亨，利有攸往',
    explanation: '随风而巽，柔顺进取。适合细致规划，稳步前进。',
    fortune: ['细致规划', '稳步前进', '柔顺进取', '循序渐进']
  },
  '风天小畜': {
    upper: '巽',
    lower: '乾',
    symbol: '䷈',
    meaning: '亨，密云不雨',
    explanation: '风行天上，畜养以待。宜积蓄力量，等待时机。',
    fortune: ['积蓄力量', '等待时机', '畜养以待', '准备充分']
  },
  '风火家人': {
    upper: '巽',
    lower: '离',
    symbol: '䷤',
    meaning: '利女贞',
    explanation: '风自火出，家人相安。家庭和睦，事业顺利。',
    fortune: ['家庭和睦', '事业顺利', '和气生财', '团结互助']
  },
  '风雷益': {
    upper: '巽',
    lower: '震',
    symbol: '䷩',
    meaning: '利有攸往，利涉大川',
    explanation: '风雷益，损上益下。损己利人，必有回报。',
    fortune: ['损己利人', '必有回报', '互助共赢', '和气生财']
  },
  '天雷无妄': {
    upper: '乾',
    lower: '震',
    symbol: '䷘',
    meaning: '元亨利贞，其匪正有眚',
    explanation: '天雷无妄，顺其自然。不可妄动，顺其自然。',
    fortune: ['顺其自然', '不可妄动', '脚踏实地', '守正不阿']
  },
  '天火同人': {
    upper: '乾',
    lower: '离',
    symbol: '䷌',
    meaning: '同人于野，亨',
    explanation: '天与火同，和衷共济。团结合作，事业有成。',
    fortune: ['团结合作', '和衷共济', '事业有成', '齐心协力']
  },
  '火泽睽': {
    upper: '离',
    lower: '兑',
    symbol: '䷥',
    meaning: '小事吉',
    explanation: '火动上，泽动下，二女同居，其志不同行。需要化解矛盾，寻求共识。',
    fortune: ['需化解矛盾', '寻求共识', '小事可为', '以和为贵']
  },
  '火雷噬嗑': {
    upper: '离',
    lower: '震',
    symbol: '䷔',
    meaning: '亨，利用狱',
    explanation: '雷电噬嗑，刚决柔。适合解决问题，清除障碍。',
    fortune: ['解决问题', '清除障碍', '刚柔并济', '化险为夷']
  },
  
  // 坎卦系
  '坎为水': {
    upper: '坎',
    lower: '坎',
    symbol: '䷜',
    meaning: '习坎，有孚，维心亨',
    explanation: '水流不盈，行险而不失其信。需要坚持信念，渡过难关。',
    fortune: ['坚持信念', '渡过难关', '诚信为本', '守正不移']
  },
  '水泽节': {
    upper: '坎',
    lower: '兑',
    symbol: '䷾',
    meaning: '亨，苦节不可贞',
    explanation: '泽上有水，节制有度。适度节制，不可过度。',
    fortune: ['适度节制', '不可过度', '量力而行', '平衡发展']
  },
  '水雷屯': {
    upper: '坎',
    lower: '震',
    symbol: '䷂',
    meaning: '元亨利贞，勿用有攸往',
    explanation: '水雷屯，刚柔始交而难生。起步阶段，困难重重，需耐心等待。',
    fortune: ['起步阶段', '困难重重', '耐心等待', '积蓄力量'],
    fortuneLevel: 'MINOR_INAUSPICIOUS',
    fortuneName: '小凶',
    fortuneColor: '#ffa940',
    fortuneIcon: '⚠',
    fortuneScore: 30
  },
  '水火既济': {
    upper: '坎',
    lower: '离',
    symbol: '䷾',
    meaning: '亨小，利贞',
    explanation: '水火相交，既济之象。事情完成，但需谨慎维持。',
    fortune: ['事情完成', '谨慎维持', '居安思危', '精益求精']
  },
  '泽火革': {
    upper: '兑',
    lower: '离',
    symbol: '䷰',
    meaning: '己日乃孚，元亨利贞',
    explanation: '泽中有火，变革之象。适合改革，把握时机。',
    fortune: ['适合改革', '把握时机', '与时俱进', '革故鼎新']
  },
  '雷火丰': {
    upper: '震',
    lower: '离',
    symbol: '䷶',
    meaning: '亨，王假之',
    explanation: '雷电皆至，丰大之象。运势极佳，但要谦虚谨慎。',
    fortune: ['运势极佳', '谦虚谨慎', '把握机遇', '大展宏图']
  },
  '地水师': {
    upper: '坤',
    lower: '坎',
    symbol: '䷆',
    meaning: '贞，丈人，吉无咎',
    explanation: '地中有水，众志成城。团结一致，克服困难。',
    fortune: ['团结一致', '克服困难', '众志成城', '共同进退']
  },
  
  // 离卦系
  '离为火': {
    upper: '离',
    lower: '离',
    symbol: '䷝',
    meaning: '利贞，亨',
    explanation: '明两作离，君子以继明照四方。前途光明，努力进取。',
    fortune: ['前途光明', '努力进取', '继明四方', '大展宏图']
  },
  '火山旅': {
    upper: '离',
    lower: '艮',
    symbol: '䷷',
    meaning: '小亨，旅贞吉',
    explanation: '火在山上，旅寓之象。适合外出，拓展视野。',
    fortune: ['适合外出', '拓展视野', '游历四方', '增长见识']
  },
  '火风鼎': {
    upper: '离',
    lower: '巽',
    symbol: '䷱',
    meaning: '元吉，亨',
    explanation: '木上有火，鼎新之象。创新改革，必有成就。',
    fortune: ['创新改革', '必有成就', '鼎新革故', '与时俱进']
  },
  '火水未济': {
    upper: '离',
    lower: '坎',
    symbol: '䷿',
    meaning: '亨，小狐汔济',
    explanation: '火在水上，未济之象。事情未成，需继续努力。',
    fortune: ['事情未成', '继续努力', '持之以恒', '必有收获']
  },
  '山水蒙': {
    upper: '艮',
    lower: '坎',
    symbol: '䷃',
    meaning: '亨，匪我求童蒙',
    explanation: '山下出泉，蒙童之象。适合学习，开启智慧。',
    fortune: ['适合学习', '开启智慧', '求学深造', '积累知识']
  },
  '风水涣': {
    upper: '巽',
    lower: '坎',
    symbol: '䷺',
    meaning: '亨，王假有庙',
    explanation: '风行水上，离散之象。化解矛盾，团结一致。',
    fortune: ['化解矛盾', '团结一致', '和气生财', '和谐相处']
  },
  '天水讼': {
    upper: '乾',
    lower: '坎',
    symbol: '䷅',
    meaning: '有孚，窒惕，中吉',
    explanation: '天与水违行，争讼之象。避免争执，寻求和解。',
    fortune: ['避免争执', '寻求和解', '以和为贵', '退一步海阔天空']
  },
  
  // 艮卦系
  '艮为山': {
    upper: '艮',
    lower: '艮',
    symbol: '䷳',
    meaning: '艮其背，不获其身',
    explanation: '兼山艮，动静适时。知止不殆，守正待时。',
    fortune: ['知止不殆', '守正待时', '动静适时', '稳健发展']
  },
  '山火贲': {
    upper: '艮',
    lower: '离',
    symbol: '䷕',
    meaning: '亨，小利有攸往',
    explanation: '山下有火，贲饰之象。注重外表，提升形象。',
    fortune: ['注重外表', '提升形象', '美化环境', '装饰一新']
  },
  '山天大畜': {
    upper: '艮',
    lower: '乾',
    symbol: '䷙',
    meaning: '利贞，不家食',
    explanation: '天在山中，大畜之象。积蓄力量，大有可为。',
    fortune: ['积蓄力量', '大有可为', '厚积薄发', '大展宏图']
  },
  '山泽损': {
    upper: '艮',
    lower: '兑',
    symbol: '䷨',
    meaning: '有孚，元吉，无咎',
    explanation: '山下有泽，损下益上。损己利人，必有回报。',
    fortune: ['损己利人', '必有回报', '互助共赢', '和气生财']
  },
  '天泽履': {
    upper: '乾',
    lower: '兑',
    symbol: '䷉',
    meaning: '履虎尾，不咥人，亨',
    explanation: '天泽履，小心翼翼。谨慎行事，避免风险。',
    fortune: ['谨慎行事', '避免风险', '如履薄冰', '稳健发展']
  },
  '风泽中孚': {
    upper: '巽',
    lower: '兑',
    symbol: '䷼',
    meaning: '豚鱼吉，利涉大川',
    explanation: '泽上有风，诚信之象。诚信为本，事业有成。',
    fortune: ['诚信为本', '事业有成', '取信于人', '和气生财']
  },
  '风山渐': {
    upper: '巽',
    lower: '艮',
    symbol: '䷴',
    meaning: '女归吉，利贞',
    explanation: '山上有木，渐进之象。循序渐进，稳步前进。',
    fortune: ['循序渐进', '稳步前进', '按部就班', '稳扎稳打']
  },
  
  // 兑卦系
  '兑为泽': {
    upper: '兑',
    lower: '兑',
    symbol: '䷹',
    meaning: '亨，利贞',
    explanation: '丽泽兑，君子以朋友讲习。和悦相处，共同进步。',
    fortune: ['和悦相处', '共同进步', '友谊长存', '和气生财']
  },
  '泽水困': {
    upper: '兑',
    lower: '坎',
    symbol: '䷮',
    meaning: '亨，贞，大人吉',
    explanation: '泽无水，困顿之象。困难重重，需坚守等待。',
    fortune: ['困难重重', '坚守等待', '沉着应对', '转机将至'],
    fortuneLevel: 'IN AUSPICIOUS',
    fortuneName: '凶',
    fortuneColor: '#ff4d4f',
    fortuneIcon: '✗',
    fortuneScore: 10
  },
  '泽萃': {
    upper: '兑',
    lower: '坤',
    symbol: '䷬',
    meaning: '亨，王假有庙',
    explanation: '泽上于地，聚萃之象。聚集人才，共同发展。',
    fortune: ['聚集人才', '共同发展', '团结协作', '共创辉煌']
  },
  '泽山咸': {
    upper: '兑',
    lower: '艮',
    symbol: '䷞',
    meaning: '亨，利贞，取女吉',
    explanation: '山上有泽，感应之象。情感共鸣，相互理解。',
    fortune: ['情感共鸣', '相互理解', '和谐相处', '美满幸福']
  },
  '水山蹇': {
    upper: '坎',
    lower: '艮',
    symbol: '䷦',
    meaning: '利西南，不利东北',
    explanation: '山上有水，蹇难之象。前路艰难，宜退守自保。',
    fortune: ['前路艰难', '宜退守', '自保为上', '等待时机']
  },
  '地山谦': {
    upper: '坤',
    lower: '艮',
    symbol: '䷎',
    meaning: '亨，君子有终',
    explanation: '地中有山，谦虚受益。谦虚谨慎，必有收获。',
    fortune: ['谦虚受益', '必有收获', '低调做人', '厚德载物']
  },
  '雷山小过': {
    upper: '震',
    lower: '艮',
    symbol: '䷽',
    meaning: '亨，利贞',
    explanation: '山上有雷，小过之象。小事可为，大事需谨慎。',
    fortune: ['小事可为', '大事谨慎', '量力而行', '稳扎稳打']
  },
  '雷泽归妹': {
    upper: '震',
    lower: '兑',
    symbol: '䷵',
    meaning: '征凶，无攸利',
    explanation: '泽上有雷，归妹之象。时机未到，不宜行动。',
    fortune: ['时机未到', '不宜行动', '耐心等待', '积蓄力量']
  }
};

// 爻位含义
const LINE_MEANINGS = {
  1: {
    position: '初爻',
    meaning: '事之始，萌芽状态，谨慎起步',
    keywords: ['开始', '萌芽', '起步', '谨慎']
  },
  2: {
    position: '二爻',
    meaning: '事之中，发展状态，稳重前行',
    keywords: ['发展', '进步', '稳重', '前行']
  },
  3: {
    position: '三爻',
    meaning: '事之极，危机状态，需谨慎应对',
    keywords: ['危机', '转折', '关键', '谨慎']
  },
  4: {
    position: '四爻',
    meaning: '事之转，转折状态，把握机遇',
    keywords: ['转折', '变化', '机遇', '把握']
  },
  5: {
    position: '五爻',
    meaning: '事之成，成功状态，大展宏图',
    keywords: ['成功', '成就', '辉煌', '圆满']
  },
  6: {
    position: '上爻',
    meaning: '事之终，终结状态，善始善终',
    keywords: ['终结', '总结', '圆满', '善终']
  }
};

// 动爻解释（基础）
const MOVING_LINE_MEANINGS = {
  yang: {
    moving: '阳动',
    meaning: '阳气外泄，势将转化',
    interpretation: '阳爻动，象征积极力量发生变化，需注意把握机遇，但不可过度。'
  },
  yin: {
    moving: '阴动',
    meaning: '阴气内敛，静待其变',
    interpretation: '阴爻动，象征消极力量发生变化，宜守不宜攻，耐心等待。'
  }
};

// 动爻详细解释 - 每个爻位的阳动和阴动解释
const MOVING_LINE_DETAILED_MEANINGS = {
  // 初爻（第一爻）动爻解释
  1: {
    yang: {
      fortune: '小吉',
      interpretation: '初爻阳动，象征新的开始充满活力。适合开启新计划，积极行动，但要脚踏实地，避免冒进。'
    },
    yin: {
      fortune: '小凶',
      interpretation: '初爻阴动，象征起步阶段受阻。需要耐心准备，不宜急于求成，打好基础更重要。'
    }
  },
  // 二爻动爻解释
  2: {
    yang: {
      fortune: '中吉',
      interpretation: '二爻阳动，象征发展顺利。事情进展良好，适合持续努力，但要注意细节，避免疏忽。'
    },
    yin: {
      fortune: '中平',
      interpretation: '二爻阴动，象征进展缓慢。需要调整策略，稳扎稳打，不宜急功近利。'
    }
  },
  // 三爻动爻解释
  3: {
    yang: {
      fortune: '凶',
      interpretation: '三爻阳动，象征危机出现。面临重大挑战，需要谨慎应对，避免决策失误。'
    },
    yin: {
      fortune: '小凶',
      interpretation: '三爻阴动，象征困境渐显。需保持冷静，寻求帮助，不宜独自承担。'
    }
  },
  // 四爻动爻解释
  4: {
    yang: {
      fortune: '中吉',
      interpretation: '四爻阳动，象征外部机遇。有贵人相助或外部机会，适合把握，但要保持谦逊。'
    },
    yin: {
      fortune: '中平',
      interpretation: '四爻阴动，象征环境变化。需要适应新环境，灵活应对，不宜固守己见。'
    }
  },
  // 五爻动爻解释
  5: {
    yang: {
      fortune: '大吉',
      interpretation: '五爻阳动，象征成功在望。核心事务进展顺利，适合大展宏图，但要戒骄戒躁。'
    },
    yin: {
      fortune: '中凶',
      interpretation: '五爻阴动，象征核心受阻。关键环节出现问题，需要特别重视，及时调整。'
    }
  },
  // 上爻（第六爻）动爻解释
  6: {
    yang: {
      fortune: '中吉',
      interpretation: '上爻阳动，象征结局圆满。事情将圆满结束，善始善终，但要注意总结反思。'
    },
    yin: {
      fortune: '凶',
      interpretation: '上爻阴动，象征结局不利。收尾阶段遇到困难，需要谨慎处理，避免功亏一篑。'
    }
  }
};

// 地支信息
const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

module.exports = {
  BAGUA,
  HEXAGRAMS,
  LINE_MEANINGS,
  MOVING_LINE_MEANINGS,
  MOVING_LINE_DETAILED_MEANINGS,
  EARTHLY_BRANCHES
};
