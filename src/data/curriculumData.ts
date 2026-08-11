import { Grade, Subject, Poem, CharacterItem, EssayTopic, MathFormula, VocabCard, EnglishDialogue } from '../types';

export const GRADE_LABELS: Record<Grade, string> = {
  G1: '一年级 (下册/上册)',
  G2: '二年级',
  G3: '三年级',
  G4: '四年级',
  G5: '五年级',
  G6: '六年级',
};

export const SUBJECT_LABELS: Record<Subject, { name: string; color: string; icon: string }> = {
  chinese: { name: '语文', color: 'from-amber-500 to-orange-600', icon: '📖' },
  math: { name: '数学', color: 'from-blue-500 to-indigo-600', icon: '🧮' },
  english: { name: '英语', color: 'from-emerald-500 to-teal-600', icon: '🔤' },
};

// ------------------- 语文古诗词数据 -------------------
export const POEMS_DATA: Record<Grade, Poem[]> = {
  G1: [
    {
      id: 'p1_1',
      title: '咏鹅',
      author: '骆宾王',
      dynasty: '唐代',
      pinyinTitle: 'yǒng é',
      lines: ['鹅，鹅，鹅，', '曲项向天歌。', '白毛浮绿水，', '红掌拨清波。'],
      pinyinLines: [
        'é, é, é,',
        'qū xiàng xiàng tiān gē.',
        'bái máo fú lǜ shuǐ,',
        'hóng zhǎng bō qīng bō.'
      ],
      translation: '鹅鹅鹅，弯曲着脖子朝天歌唱。洁白的羽毛漂浮在碧绿的水面上，红色的脚掌划动着清澈的水波。',
      appreciation: '这是骆宾王七岁时写的诗，用极具色彩感的词汇描绘了白鹅游泳的可爱姿态。'
    },
    {
      id: 'p1_2',
      title: '静夜思',
      author: '李白',
      dynasty: '唐代',
      pinyinTitle: 'jìng yè sī',
      lines: ['床前明月光，', '疑是地上霜。', '举头望明月，', '低头思故乡。'],
      pinyinLines: [
        'chuáng qián míng yuè guāng,',
        'yí shì dì shàng shuāng.',
        'jǔ tóu wàng míng yuè,',
        'dī tóu sī gù xiāng.'
      ],
      translation: '明亮的月光撒在床前，好像地上铺了一层洁白的霜。抬起头看着明月，低下头思念起远方的故乡。',
      appreciation: '语言平实自然，传达出远客思乡的深切情感，千古流传。'
    },
    {
      id: 'p1_3',
      title: '悯农（其二）',
      author: '李绅',
      dynasty: '唐代',
      pinyinTitle: 'mǐn nóng',
      lines: ['锄禾日当午，', '汗滴禾下土。', '谁知盘中餐，', '粒粒皆辛苦。'],
      pinyinLines: [
        'chú hé rì dāng wǔ,',
        'hàn dī hé xià tǔ.',
        'shuí zhī pán zhōng cān,',
        'lì lì jiē xīn kǔ.'
      ],
      translation: '农民在中午太阳正烈时在田间锄禾，汗水滴落在禾苗下的泥土里。有谁知道盘里的饭菜，每一粒都是农民辛辛苦苦得来的呢？',
      appreciation: '提醒大家要珍惜粮食，尊重农民叔叔阿姨的劳动成果。'
    }
  ],
  G2: [
    {
      id: 'p2_1',
      title: '登鹳雀楼',
      author: '王之涣',
      dynasty: '唐代',
      pinyinTitle: 'dēng guàn què lóu',
      lines: ['白日依山尽，', '黄河入海流。', '欲穷千里目，', '更上一层楼。'],
      pinyinLines: [
        'bái rì yī shān jìn,',
        'huáng hé rù hǎi liú.',
        'yù qióng qiān lǐ mù,',
        'gèng shàng yī céng lóu.'
      ],
      translation: '夕阳依傍着西山慢慢沉落，滔滔的黄河奔腾流向大海。要想看到更远更广阔的风景，就需要再登上一层楼。',
      appreciation: '后两句富于哲理，激励人们不断进取、追求更高远的目标。'
    },
    {
      id: 'p2_2',
      title: '望庐山瀑布',
      author: '李白',
      dynasty: '唐代',
      pinyinTitle: 'wàng lú shān pù bù',
      lines: ['日照香炉生紫烟，', '遥看瀑布挂前川。', '飞流直下三千尺，', '疑是银河落九天。'],
      pinyinLines: [
        'rì zhào xiāng lú shēng zǐ yān,',
        'yáo kàn pù bù guà qián chuān.',
        'fēi liú zhí xià sān qiān chǐ,',
        'yí shì yín hé luò jiǔ tiān.'
      ],
      translation: '太阳照射在香炉峰上升腾起紫色云烟，远远看去瀑布就像一条悬挂在山前的长河。湍急的瀑布直飞而下三千尺，让人怀疑是银河从九天落入凡间。',
      appreciation: '想象奇特，气势磅礴，展示了大自然的宏伟壮丽。'
    }
  ],
  G3: [
    {
      id: 'p3_1',
      title: '绝句',
      author: '杜甫',
      dynasty: '唐代',
      pinyinTitle: 'jué jù',
      lines: ['两个黄鹂鸣翠柳，', '一行白鹭上青天。', '窗含西岭千秋雪，', '门泊东吴万里船。'],
      translation: '两只黄鹂在翠绿的柳枝间欢快地鸣叫，一行白鹭在蔚蓝的天空翱翔。坐在窗前可以看到西岭终年不化的积雪，门外停泊着从东吴远道而来的万里船只。',
      appreciation: '四句四景，有声有色，表现了春回大地的欣欣向荣之景象。'
    },
    {
      id: 'p3_2',
      title: '饮湖上初晴后雨',
      author: '苏轼',
      dynasty: '宋代',
      pinyinTitle: 'yǐn hú shàng chū qíng hòu yǔ',
      lines: ['水光潋滟晴方好，', '山色空蒙雨亦奇。', '欲把西湖比西子，', '淡妆浓抹总相宜。'],
      translation: '在晴朗的阳光下，西湖水波荡漾，十分美好；在阴雨笼罩中，山色迷茫，也是奇妙的景观。若把西湖比作美女西施，无论是淡雅打扮还是浓艳妆容，都一样美丽。',
      appreciation: '巧妙地把西湖比作西施，将西湖在不同天气下的唯美风姿表现得淋漓尽致。'
    }
  ],
  G4: [
    {
      id: 'p4_1',
      title: '题西林壁',
      author: '苏轼',
      dynasty: '宋代',
      lines: ['横看成岭侧成峰，', '远近高低各不同。', '不识庐山真面目，', '只缘身在此山中。'],
      translation: '从正面看庐山是一连串山岭，从侧面看是高耸的山峰，从远处、近处、高处、低处看形态各有不同。之所以认不清庐山的真面目，是因为自己身处在山峰之中啊。',
      appreciation: '蕴含深刻哲理：看问题要全面客观看待，不能“当局者迷”。'
    }
  ],
  G5: [
    {
      id: 'p5_1',
      title: '枫桥夜泊',
      author: '张继',
      dynasty: '唐代',
      lines: ['月落乌啼霜满天，', '江枫渔火对愁眠。', '姑苏城外寒山寺，', '夜半钟声到客船。'],
      translation: '月亮落下乌鸦啼叫秋霜满天，面对江边的枫树和渔火带着愁绪难以入眠。苏州城外寂静的寒山寺，半夜悠扬的钟声飘到了客船上。',
      appreciation: '意境幽远凄美，表达了旅途羁旅羁思与孤独心态。'
    }
  ],
  G6: [
    {
      id: 'p6_1',
      title: '竹石',
      author: '郑燮',
      dynasty: '清代',
      lines: ['咬定青山不放松，', '立根原在破岩中。', '千磨万击还坚劲，', '任尔东西南北风。'],
      translation: '竹子抓住青山紧紧不放，把根深深扎在破裂的岩石缝隙中。经历无数次磨难和打击依然坚韧强劲，任凭你四面八方吹来狂风。',
      appreciation: '赞美竹子扎根坚实、坚韧不拔的崇高品格，借物喻人，坚守原则。'
    }
  ]
};

// ------------------- 汉字与成语 (生字表) -------------------
export const CHARACTERS_DATA: Record<Grade, CharacterItem[]> = {
  G1: [
    { char: '天', pinyin: 'tiān', radical: '大', strokes: 4, words: ['天空', '天气', '明天'], sentence: '今天的天空特别晴朗，万里无云。' },
    { char: '地', pinyin: 'dì', radical: '土', strokes: 6, words: ['大地', '地方', '地面'], sentence: '小草从泥土里探出头来，铺满了大地。' },
    { char: '人', pinyin: 'rén', radical: '人', strokes: 2, words: ['好人', '人口', '大人'], sentence: '我们都要做一个讲诚信的好人。' },
    { char: '水', pinyin: 'shuǐ', radical: '水', strokes: 4, words: ['水果', '河水', '喝水'], sentence: '多吃水果多喝水，身体棒棒健康好。' }
  ],
  G2: [
    { char: '海', pinyin: 'hǎi', radical: '氵', strokes: 10, words: ['大海', '海水', '海鸟'], sentence: '大海波浪翻滚，海鸟在蓝天飞翔。' },
    { char: '春', pinyin: 'chūn', radical: '日', strokes: 9, words: ['春天', '春风', '春暖花开'], sentence: '春风吹过，千树万树百花盛开。' }
  ],
  G3: [
    { char: '融', pinyin: 'róng', radical: '虫', strokes: 16, words: ['融合', '融化', '金融'], sentence: '冰雪融化，大地迎来了温暖的春光。' },
    { char: '蔚', pinyin: 'wèi', radical: '艹', strokes: 14, words: ['蔚蓝', '蔚为壮观'], sentence: '蔚蓝的大海与天空连成了一片。' }
  ],
  G4: [
    { char: '缘', pinyin: 'yuán', radical: '纟', strokes: 12, words: ['缘故', '缘分', '无缘无故'], sentence: '我们能成为好朋友，真是一种难得的缘分。' }
  ],
  G5: [
    { char: '磅', pinyin: 'páng', radical: '石', strokes: 15, words: ['磅礴', '气势磅礴'], sentence: '瀑布飞流直下，气势极其磅礴震撼。' }
  ],
  G6: [
    { char: '韧', pinyin: 'rèn', radical: '韦', strokes: 7, words: ['坚韧', '韧性', '韧带'], sentence: '他在困境中展现出了极强的坚韧毅力。' }
  ]
};

// ------------------- 作文指引 -------------------
export const ESSAY_TOPICS: Record<Grade, EssayTopic[]> = {
  G1: [
    { id: 'e1', title: '我最喜欢的小动物', grade: 'G1', prompt: '用简单的话写写你喜爱的小猫、小狗或小兔子，写写它的样子和可爱的动作。', sampleOutline: ['1. 交代小动物的名字与种类', '2. 描写外貌（毛色、眼睛、尾巴）', '3. 描写它的趣味小动作或吃食物样子'], goodWords: ['毛茸茸', '水汪汪', '活泼可爱', '一摇一摆'] }
  ],
  G2: [
    { id: 'e2', title: '难忘的一次游戏', grade: 'G2', prompt: '回想一下和同学们玩老鹰捉小鸡或丢手绢的过程，把欢声笑语写下来。', sampleOutline: ['1. 游戏时间和参与人', '2. 游戏规则与精彩过程', '3. 你的心里感受'], goodWords: ['欢天喜地', '追赶', '欢声笑语', '手忙脚乱'] }
  ],
  G3: [
    { id: 'e3', title: '美在身边', grade: 'G3', prompt: '身边有哪些美丽的风景或好人好事？记录下一个打动你的瞬间。', sampleOutline: ['1. 场景引出（校园、公园或社区）', '2. 细节描写（色彩、声音、品质）', '3. 表达内心的感动与赞美'], goodWords: ['赏心悦目', '默默无闻', '温暖', '美不胜收'] }
  ],
  G4: [
    { id: 'e4', title: '记一次有趣的实验', grade: 'G4', prompt: '记一次科学课或在家做的小实验，写清楚实验步骤与思考结果。', sampleOutline: ['1. 准备材料与实验目的', '2. 步骤展开（首先、接着、然后、最后）', '3. 现象产生与科学原理发现'], goodWords: ['目不转睛', '神奇', '恍然大悟', '井井有条'] }
  ],
  G5: [
    { id: 'e5', title: '二十年后的家乡', grade: 'G5', prompt: '发挥想象力，描写二十年后的科技家乡与环境变迁。', sampleOutline: ['1. 时空穿越引出', '2. 环境生态与智能科技改变', '3. 亲人团聚与美好祝愿'], goodWords: ['焕然一新', '绿树成荫', '智能便利', '沧海桑田'] }
  ],
  G6: [
    { id: 'e6', title: '毕业季的感激', grade: 'G6', prompt: '即将离开小学母校，写一封信或一篇文章表达对老师与同学的深厚情谊。', sampleOutline: ['1. 难忘的小学岁月回顾', '2. 印象最深的恩师教诲与同窗友谊', '3. 展望未来，表达感恩'], goodWords: ['春风化雨', '桃李芬芳', '依依不舍', '砥砺前行'] }
  ]
};

// ------------------- 数学核心公式与知识点 -------------------
export const MATH_FORMULAS: Record<Grade, MathFormula[]> = {
  G1: [
    { id: 'm1_1', category: '基础运算', name: '加法交换律（初步感悟）', formula: 'a + b = b + a', explanation: '两个数相加，交换加数的位置，和不变。例如 3 + 5 = 5 + 3 = 8。', example: '小明有3个苹果，小红有5个，一共是 3+5=8 个；小红先拿5个，小明再拿3个，也是8个。' },
    { id: 'm1_2', category: '几何认识', name: '基础平面图形', formula: '长方形、正方形、三角形、圆形', explanation: '正方形有4条相等的边和4个直角；圆是没有直角和尖角的曲线图形。', example: '魔方表面是正方形，硬币表面是圆形。' }
  ],
  G2: [
    { id: 'm2_1', category: '乘法口诀', name: '九九乘法表', formula: '1×1=1 ... 9×9=81', explanation: '乘法是相同加数相加的简便计算。3×4 表示 4个3 相加（3+3+3+3=12）。', example: '每只兔子吃2根胡萝卜，4只兔子吃 2×4=8 根胡萝卜。' },
    { id: 'm2_2', category: '计量单位', name: '长度单位换算', formula: '1 米 (m) = 100 厘米 (cm)', explanation: '量较短的物体用厘米，量较长的物体或距离用米。', example: '铅笔长约 18 厘米，教室黑板长约 3 米。' }
  ],
  G3: [
    { id: 'm3_1', category: '周长计算', name: '长方形与正方形周长', formula: '长方形周长 = (长 + 宽) × 2； 正方形周长 = 边长 × 4', explanation: '周长是指封闭图形一周所有边长加起来的总和。', example: '长5米，宽3米的长方形菜园，周长为 (5+3)×2 = 16米。' },
    { id: 'm3_2', category: '分数初步', name: '同分母分数加减法', formula: 'a/c + b/c = (a+b)/c', explanation: '分母相同，分子直接相加减，分母保持不变。', example: '1/5 + 2/5 = 3/5。' }
  ],
  G4: [
    { id: 'm4_1', category: '面积计算', name: '长方形与正方形面积', formula: '长方形面积 = 长 × 宽； 正方形面积 = 边长 × 边长', explanation: '面积表示物体表面或平面图形的大小，单位常用平方米(m²)或平方厘米(cm²)。', example: '长8米宽5米的地毯，面积是 8×5 = 40 平方米。' },
    { id: 'm4_2', category: '运算定律', name: '乘法分配律', formula: '(a + b) × c = a×c + b×c', explanation: '两个数的和与一个数相乘，可以先把它们分别与这个数相乘，再相加。', example: '(100 + 2) × 5 = 100×5 + 2×5 = 500 + 10 = 510。' }
  ],
  G5: [
    { id: 'm5_1', category: '多边形面积', name: '三角形与梯形面积公式', formula: 'S三角形 = 底 × 高 ÷ 2； S梯形 = (上底 + 下底) × 高 ÷ 2', explanation: '两个完全相同的三角形可以拼成一个平行四边形，因此面积除以2。', example: '底为6cm，高为4cm的三角形，面积是 6×4÷2 = 12 cm²。' },
    { id: 'm5_2', category: '方程与代数', name: '一元一次方程', formula: 'ax + b = c', explanation: '含有未知数的等式叫方程。利用等式的性质（两边同加减乘除）求解。', example: '2x + 5 = 15 => 2x = 10 => x = 5。' }
  ],
  G6: [
    { id: 'm6_1', category: '圆与几何', name: '圆的周长与面积', formula: 'C = 2πr = πd； S = πr²', explanation: 'π 约等于 3.14。r 为半径，d 为直径。', example: '半径为 3 厘米的圆，周长 C = 2×3.14×3 = 18.84cm，面积 S = 3.14×3² = 28.26cm²。' },
    { id: 'm6_2', category: '百分数与比例', name: '比例的基本性质', formula: '若 a : b = c : d，则 a × d = b × c', explanation: '在比例中，两个外项的积等于两个内项的积。', example: '3 : 5 = x : 20 => 5x = 60 => x = 12。' }
  ]
};

// ------------------- 英语核心词汇与句型 -------------------
export const ENGLISH_VOCAB: Record<Grade, VocabCard[]> = {
  G1: [
    { word: 'apple', phonetic: '/ˈæpl/', translation: '苹果', partOfSpeech: 'n.', exampleEn: 'I like eating a red apple.', exampleCn: '我喜欢吃红苹果。', category: '水果水果' },
    { word: 'cat', phonetic: '/kæt/', translation: '小猫', partOfSpeech: 'n.', exampleEn: 'The cute cat is sleeping.', exampleCn: '可爱的小猫正在睡觉。', category: '可爱动物' },
    { word: 'book', phonetic: '/bʊk/', translation: '书本', partOfSpeech: 'n.', exampleEn: 'Open your English book.', exampleCn: '打开你的英语书。', category: '文具学习' },
    { word: 'happy', phonetic: '/ˈhæpi/', translation: '高兴的', partOfSpeech: 'adj.', exampleEn: 'We are very happy today.', exampleCn: '我们今天非常高兴。', category: '情绪感受' }
  ],
  G2: [
    { word: 'family', phonetic: '/ˈfæməli/', translation: '家庭/家人', partOfSpeech: 'n.', exampleEn: 'I love my happy family.', exampleCn: '我爱我幸福的家庭。', category: '家庭成员' },
    { word: 'yellow', phonetic: '/ˈjeləʊ/', translation: '黄色的', partOfSpeech: 'adj.', exampleEn: 'Look at the yellow banana.', exampleCn: '看那个黄色的香蕉。', category: '缤纷色彩' },
    { word: 'friend', phonetic: '/frend/', translation: '朋友', partOfSpeech: 'n.', exampleEn: 'Tom is my best friend.', exampleCn: '汤姆是我最好的朋友。', category: '日常交往' }
  ],
  G3: [
    { word: 'weather', phonetic: '/ˈweðə(r)/', translation: '天气', partOfSpeech: 'n.', exampleEn: 'How is the weather today?', exampleCn: '今天天气怎么样？', category: '自然天气' },
    { word: 'season', phonetic: '/ˈsiːzn/', translation: '季节', partOfSpeech: 'n.', exampleEn: 'Spring is my favorite season.', exampleCn: '春天是我最喜欢的季节。', category: '自然天气' }
  ],
  G4: [
    { word: 'adventure', phonetic: '/ədˈventʃə(r)/', translation: '冒险/探险', partOfSpeech: 'n.', exampleEn: 'They started a grand adventure.', exampleCn: '他们开启了一场宏大的探险。', category: '趣味故事' },
    { word: 'intelligent', phonetic: '/ɪnˈtelɪdʒənt/', translation: '聪明的', partOfSpeech: 'adj.', exampleEn: 'Dolphins are intelligent animals.', exampleCn: '海豚是聪明的动物。', category: '品质形容词' }
  ],
  G5: [
    { word: 'environment', phonetic: '/ɪnˈvaɪrənmənt/', translation: '环境', partOfSpeech: 'n.', exampleEn: 'We must protect our environment.', exampleCn: '我们必须保护我们的环境。', category: '社会与自然' },
    { word: 'frequently', phonetic: '/ˈfriːkwəntli/', translation: '频繁地', partOfSpeech: 'adv.', exampleEn: 'She visits the library frequently.', exampleCn: '她经常去图书馆。', category: '频率副词' }
  ],
  G6: [
    { word: 'achievement', phonetic: '/əˈtʃiːvmənt/', translation: '成就/成绩', partOfSpeech: 'n.', exampleEn: 'Passing the exam is a great achievement.', exampleCn: '通过考试是一件了不起的成就。', category: '学习励志' },
    { word: 'perseverance', phonetic: '/ˌpɜːsɪˈvɪərəns/', translation: '坚持不懈/毅力', partOfSpeech: 'n.', exampleEn: 'Perseverance leads to final success.', exampleCn: '坚持不懈将带来最终的成功。', category: '学习励志' }
  ]
};

export const ENGLISH_DIALOGUES: Record<Grade, EnglishDialogue[]> = {
  G1: [
    {
      id: 'd1',
      title: '问候与自我介绍 (Greetings)',
      topic: '打招呼',
      roles: ['Sam', 'Amy'],
      dialogue: [
        { speaker: 'Sam', textEn: 'Hello! I am Sam. What is your name?', textCn: '你好！我是萨姆。你叫什么名字？' },
        { speaker: 'Amy', textEn: 'Hi Sam! My name is Amy. Nice to meet you!', textCn: '嗨，萨姆！我叫艾米。很高兴见到你！' },
        { speaker: 'Sam', textEn: 'Nice to meet you too, Amy!', textCn: '我也很高兴见到你，艾米！' }
      ]
    }
  ],
  G2: [
    {
      id: 'd2',
      title: '讨论食物与爱好 (Favorite Food)',
      topic: '喜好表达',
      roles: ['Leo', 'Lily'],
      dialogue: [
        { speaker: 'Leo', textEn: 'Do you like apples or bananas?', textCn: '你喜欢苹果还是香蕉？' },
        { speaker: 'Lily', textEn: 'I like apples! They are sweet and healthy.', textCn: '我喜欢苹果！它们又甜又健康。' },
        { speaker: 'Leo', textEn: 'Me too. Let us eat an apple together!', textCn: '我也是。咱们一起吃苹果吧！' }
      ]
    }
  ],
  G3: [
    {
      id: 'd3',
      title: '询问天气与穿衣 (Asking Weather)',
      topic: '天气日常',
      roles: ['Tom', 'Mum'],
      dialogue: [
        { speaker: 'Tom', textEn: 'Mum, how is the weather outside today?', textCn: '妈妈，今天外面天气怎么样？' },
        { speaker: 'Mum', textEn: 'It is sunny and warm! You can wear your new t-shirt.', textCn: '阳光明媚而且很温暖！你可以穿上你的新T恤。' },
        { speaker: 'Tom', textEn: 'Awesome! Let us go to the park!', textCn: '太棒了！咱们去公园吧！' }
      ]
    }
  ],
  G4: [
    {
      id: 'd4',
      title: '在学校图书馆 (At the Library)',
      topic: '学校生活',
      roles: ['Librarian', 'Peter'],
      dialogue: [
        { speaker: 'Peter', textEn: 'Excuse me, where can I find science books?', textCn: '打扰一下，请问科学类书籍在哪里？' },
        { speaker: 'Librarian', textEn: 'They are on Shelf B, right next to the window.', textCn: '它们在B架子上，就在窗户旁边。' },
        { speaker: 'Peter', textEn: 'Thank you very much!', textCn: '非常感谢您！' }
      ]
    }
  ],
  G5: [
    {
      id: 'd5',
      title: '谈论周末计划 (Weekend Plans)',
      topic: '将来打算',
      roles: ['Jack', 'Lucy'],
      dialogue: [
        { speaker: 'Jack', textEn: 'What are you going to do this Saturday?', textCn: '这个星期六你打算做什么？' },
        { speaker: 'Lucy', textEn: 'I am going to visit the science museum with my brother.', textCn: '我打算和我哥哥一起去科技馆。' },
        { speaker: 'Jack', textEn: 'Sounds cool! Can I join you guys?', textCn: '听起来太酷了！我可以加入你们吗？' }
      ]
    }
  ],
  G6: [
    {
      id: 'd6',
      title: '聊聊梦想与未来 (Dreams & Future)',
      topic: '人生理想',
      roles: ['Teacher', 'David'],
      dialogue: [
        { speaker: 'Teacher', textEn: 'David, what do you want to be in the future?', textCn: '大卫，你将来想成为什么样的人？' },
        { speaker: 'David', textEn: 'I want to be an astronaut and explore outer space!', textCn: '我想成为一名宇航员，去探索外太空！' },
        { speaker: 'Teacher', textEn: 'Work hard and keep learning, and your dream will come true!', textCn: '努力学习，坚持不懈，你的梦想一定会实现！' }
      ]
    }
  ]
};
