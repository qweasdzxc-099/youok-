import { QuizQuestion, Grade, Subject } from '../types';

export const LOCAL_QUIZ_DATABASE: QuizQuestion[] = [
  // ==================== 一年级 ====================
  // 语文
  {
    id: 'g1_c_1',
    grade: 'G1',
    subject: 'chinese',
    topic: '拼音识字',
    type: 'choice',
    question: '“鹅”字的正确声调和拼音是哪一个？',
    options: ['A. é', 'B. ě', 'C. è', 'D. ē'],
    answer: 'A. é',
    explanation: '“鹅”读二声 é，如《咏鹅》诗句“鹅，鹅，鹅，曲项向天歌”。',
    hint: '就像小鹅抬头向上唱歌的声音（二声扬）。'
  },
  {
    id: 'g1_c_2',
    grade: 'G1',
    subject: 'chinese',
    topic: '古诗默写',
    type: 'choice',
    question: '《静夜思》“举头望明月”的下一句是什么？',
    options: ['A. 遥看瀑布挂前川', 'B. 低头思故乡', 'C. 白毛浮绿水', 'D. 汗滴禾下土'],
    answer: 'B. 低头思故乡',
    explanation: '唐代李白《静夜思》：床前明月光，疑是地上霜。举头望明月，低头思故乡。',
    hint: '抬起头看明月，低下头思念家乡。'
  },
  // 数学
  {
    id: 'g1_m_1',
    grade: 'G1',
    subject: 'math',
    topic: '20以内加减法',
    type: 'choice',
    question: '小红有 8 支铅笔，妈妈又送给她 5 支，小红现在一共有多少支铅笔？',
    options: ['A. 11', 'B. 12', 'C. 13', 'D. 14'],
    answer: 'C. 13',
    explanation: '8 + 5 = 13。利用凑十法：8 加 2 凑成 10，10 再加 3 等于 13。',
    hint: '先把8凑成10，还需要加几呢？'
  },
  {
    id: 'g1_m_2',
    grade: 'G1',
    subject: 'math',
    topic: '图形认识',
    type: 'choice',
    question: '魔方的每一个面是什么形状的？',
    options: ['A. 圆形', 'B. 三角形', 'C. 正方形', 'D. 长方形'],
    answer: 'C. 正方形',
    explanation: '正六面体魔方的每个面都是边长相等的正方形。',
    hint: '四个边一样长的直角图形。'
  },
  // 英语
  {
    id: 'g1_e_1',
    grade: 'G1',
    subject: 'english',
    topic: '基础词汇',
    type: 'choice',
    question: '单词 “apple” 的中文意思是什么？',
    options: ['A. 香蕉', 'B. 苹果', 'C. 橘子', 'D. 西瓜'],
    answer: 'B. 苹果',
    explanation: 'An apple a day keeps the doctor away. apple 是苹果。',
    hint: '红红的，甜甜的，吃起来很脆的水果。'
  },

  // ==================== 二年级 ====================
  // 语文
  {
    id: 'g2_c_1',
    grade: 'G2',
    subject: 'chinese',
    topic: '部首与反义词',
    type: 'choice',
    question: '下列哪一组词语互为反义词？',
    options: ['A. 温暖 - 寒冷', 'B. 快乐 - 高兴', 'C. 漂亮 - 美丽', 'D. 奔跑 - 跑步'],
    answer: 'A. 温暖 - 寒冷',
    explanation: '“温暖”表示热乎乎，“寒冷”表示冰凉冷冻，意思相反，是反义词。',
    hint: '找一对意思完全相反的词。'
  },
  // 数学
  {
    id: 'g2_m_1',
    grade: 'G2',
    subject: 'math',
    topic: '乘法口诀',
    type: 'choice',
    question: '计算 7 × 8 的结果是多少？',
    options: ['A. 42', 'B. 49', 'C. 56', 'D. 64'],
    answer: 'C. 56',
    explanation: '九九乘法表：“七八五十六”。7 × 8 = 56。',
    hint: '回想一下七的乘法口诀。'
  },
  {
    id: 'g2_m_2',
    grade: 'G2',
    subject: 'math',
    topic: '单位换算',
    type: 'choice',
    question: '2 米等于多少厘米？',
    options: ['A. 20厘米', 'B. 200厘米', 'C. 2000厘米', 'D. 2厘米'],
    answer: 'B. 200厘米',
    explanation: '因为 1米 = 100厘米，所以 2米 = 2 × 100 = 200厘米。',
    hint: '1米有100厘米，2米就是两个100。'
  },
  // 英语
  {
    id: 'g2_e_1',
    grade: 'G2',
    subject: 'english',
    topic: '日常句型',
    type: 'choice',
    question: '当你想询问“这是什么？”时，应该用英语怎么说？',
    options: ['A. What is your name?', 'B. How are you?', 'C. What is this?', 'D. Where are you?'],
    answer: 'C. What is this?',
    explanation: '“What is this?” 意为“这是什么？”。Answer 例: It is a dog.',
    hint: 'What 表示“什么”，this 表示“这个”。'
  },

  // ==================== 三年级 ====================
  // 语文
  {
    id: 'g3_c_1',
    grade: 'G3',
    subject: 'chinese',
    topic: '成语理解',
    type: 'choice',
    question: '“水光潋滟晴方好，山色空蒙雨亦奇”描写的是哪里的风景？',
    options: ['A. 泰山', 'B. 桂林山水', 'C. 杭州西湖', 'D. 长江三峡'],
    answer: 'C. 杭州西湖',
    explanation: '苏轼《饮湖上初晴后雨》描写的是杭州西湖晴天与雨天的迷人风光。',
    hint: '诗中后两句有“欲把西湖比西子”。'
  },
  // 数学
  {
    id: 'g3_m_1',
    grade: 'G3',
    subject: 'math',
    topic: '周长计算',
    type: 'choice',
    question: '一个长方形的花坛，长是 6 米，宽是 4 米，它的周长是多少米？',
    options: ['A. 10米', 'B. 20米', 'C. 24米', 'D. 40米'],
    answer: 'B. 20米',
    explanation: '长方形周长 = (长 + 宽) × 2 = (6 + 4) × 2 = 10 × 2 = 20米。',
    hint: '把长和宽加起来再乘以 2。'
  },
  // 英语
  {
    id: 'g3_e_1',
    grade: 'G3',
    subject: 'english',
    topic: '语法代词',
    type: 'choice',
    question: '填空：“Lily is a student. _____ is nine years old.”',
    options: ['A. He', 'B. She', 'C. It', 'D. They'],
    answer: 'B. She',
    explanation: 'Lily 是女孩子，主格代词应用 She（她）。',
    hint: '女孩子用她 (She)。'
  },

  // ==================== 四年级 ====================
  // 语文
  {
    id: 'g4_c_1',
    grade: 'G4',
    subject: 'chinese',
    topic: '修辞手法',
    type: 'choice',
    question: '“下雨了，小草快乐地摇头晃脑，向大地妈妈打招呼。”这句话运用了什么修辞手法？',
    options: ['A. 比喻', 'B. 拟人', 'C. 排比', 'D. 夸张'],
    answer: 'B. 拟人',
    explanation: '把小草赋予了人的动作“摇头晃脑”和“打招呼”，属于拟人修辞。',
    hint: '把小草当作人来写。'
  },
  // 数学
  {
    id: 'g4_m_1',
    grade: 'G4',
    subject: 'math',
    topic: '乘法分配律',
    type: 'choice',
    question: '简便计算 25 × (4 + 8) 的正确拆分是哪一项？',
    options: ['A. 25 × 4 + 8', 'B. 25 × 4 × 25 × 8', 'C. 25 × 4 + 25 × 8', 'D. 25 + 4 + 8'],
    answer: 'C. 25 × 4 + 25 × 8',
    explanation: '根据乘法分配律 (a+b)×c = a×c + b×c，得 25×4 + 25×8 = 100 + 200 = 300。',
    hint: '括号里的每一项都要分别与外面的 25 相乘。'
  },
  // 英语
  {
    id: 'g4_e_1',
    grade: 'G4',
    subject: 'english',
    topic: '一般过去时',
    type: 'choice',
    question: '填空：“Yesterday, I _____ football with my friends.”',
    options: ['A. play', 'B. played', 'C. playing', 'D. plays'],
    answer: 'B. played',
    explanation: 'Yesterday 表示昨天（过去时间），动词 play 应使用过去式 played。',
    hint: '看到 Yesterday 就要用过去式。'
  },

  // ==================== 五年级 ====================
  // 语文
  {
    id: 'g5_c_1',
    grade: 'G5',
    subject: 'chinese',
    topic: '古文常识',
    type: 'choice',
    question: '“少年智则国智，少年富则国富”出自清代哪位思想家的名篇《少年中国说》？',
    options: ['A. 梁启超', 'B. 康有为', 'C. 魏源', 'D. 龚自珍'],
    answer: 'A. 梁启超',
    explanation: '《少年中国说》是梁启超创作的散文，寄托了对中国年轻一代的殷切期望。',
    hint: '戊戌变法的领袖之一，提出了“少年强则国强”。'
  },
  // 数学
  {
    id: 'g5_m_1',
    grade: 'G5',
    subject: 'math',
    topic: '方程求解',
    type: 'choice',
    question: '解方程 3x + 12 = 27，x 的值是多少？',
    options: ['A. 3', 'B. 5', 'C. 7', 'D. 9'],
    answer: 'B. 5',
    explanation: '3x = 27 - 12 => 3x = 15 => x = 5。代入检验：3×5 + 12 = 27 正确。',
    hint: '先把 +12 移到右边变成 -12，再除以 3。'
  },
  // 英语
  {
    id: 'g5_e_1',
    grade: 'G5',
    subject: 'english',
    topic: '最高级形容词',
    type: 'choice',
    question: '填空：“The blue whale is the _____ animal in the world.”',
    options: ['A. big', 'B. bigger', 'C. biggest', 'D. most big'],
    answer: 'C. biggest',
    explanation: 'in the world 在世界上（三者以上对比），必须使用最高级 the biggest。',
    hint: '单音节形容词 big 的最高级要双写 g 加 est。'
  },

  // ==================== 六年级 ====================
  // 语文
  {
    id: 'g6_c_1',
    grade: 'G6',
    subject: 'chinese',
    topic: '古诗鉴赏',
    type: 'choice',
    question: '“千磨万击还坚劲，任尔东西南北风”赞美的是哪种植物的精神品质？',
    options: ['A. 松树', 'B. 竹子', 'C. 梅花', 'D. 荷花'],
    answer: 'B. 竹子',
    explanation: '出自郑燮的《竹石》，借扎根岩石的坚劲竹子，赞美坚贞不屈的高尚品格。',
    hint: '咬定青山不放松，立根原在破岩中。'
  },
  // 数学
  {
    id: 'g6_m_1',
    grade: 'G6',
    subject: 'math',
    topic: '圆的面积',
    type: 'choice',
    question: '一个圆形水池的半径是 10 米，它的占地面积是多少平方米？（取 π ≈ 3.14）',
    options: ['A. 31.4', 'B. 62.8', 'C. 314', 'D. 1256'],
    answer: 'C. 314',
    explanation: '圆面积公式 S = π × r² = 3.14 × (10)² = 3.14 × 100 = 314 平方米。',
    hint: '半径的平方乘以 3.14。'
  },
  {
    id: 'g6_m_2',
    grade: 'G6',
    subject: 'math',
    topic: '百分数与折扣',
    type: 'choice',
    question: '一件原价 200 元的衣服，商场搞打八折优惠活动，现价是多少元？',
    options: ['A. 160元', 'B. 180元', 'C. 120元', 'D. 140元'],
    answer: 'A. 160元',
    explanation: '打八折即按原价的 80%（即 0.8）出售：200 × 0.8 = 160元。',
    hint: '打八折就是原价乘以 0.8。'
  },
  // 英语
  {
    id: 'g6_e_1',
    grade: 'G6',
    subject: 'english',
    topic: '现在完成时',
    type: 'choice',
    question: '填空：“I have already _____ my homework.”',
    options: ['A. finish', 'B. finishing', 'C. finished', 'D. finishes'],
    answer: 'C. finished',
    explanation: 'have + 动词过去分词 (finished) 构成现在完成时，表示动作已经完成。',
    hint: 'have 加动词过去分词 finished。'
  }
];
