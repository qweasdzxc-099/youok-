export type Grade = 'G1' | 'G2' | 'G3' | 'G4' | 'G5' | 'G6';

export type Subject = 'chinese' | 'math' | 'english';

export type TabType = 'resource' | 'practice' | 'battle' | 'mistakes' | 'tutor' | 'stats';

export interface Poem {
  id: string;
  title: string;
  author: string;
  dynasty: string;
  pinyinTitle?: string;
  lines: string[];
  pinyinLines?: string[];
  translation: string;
  appreciation: string;
}

export interface CharacterItem {
  char: string;
  pinyin: string;
  radical: string;
  strokes: number;
  words: string[];
  sentence: string;
}

export interface EssayTopic {
  id: string;
  title: string;
  grade: Grade;
  prompt: string;
  sampleOutline: string[];
  goodWords: string[];
}

export interface MathFormula {
  id: string;
  category: string;
  name: string;
  formula: string;
  explanation: string;
  example: string;
}

export interface VocabCard {
  word: string;
  phonetic: string;
  translation: string;
  partOfSpeech: string;
  exampleEn: string;
  exampleCn: string;
  category: string;
}

export interface EnglishDialogue {
  id: string;
  title: string;
  topic: string;
  roles: string[];
  dialogue: {
    speaker: string;
    textEn: string;
    textCn: string;
  }[];
}

export interface QuizQuestion {
  id: string;
  grade: Grade;
  subject: Subject;
  topic: string;
  type: 'choice' | 'fill' | 'true_false';
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  hint?: string;
}

export interface MistakeRecord {
  id: string;
  question: QuizQuestion;
  userAnswer: string;
  timestamp: number;
  subject: Subject;
  grade: Grade;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface UserStats {
  stars: number;
  exp: number;
  level: number;
  streakDays: number;
  totalPracticed: number;
  correctCount: number;
  subjectStats: {
    chinese: { total: number; correct: number };
    math: { total: number; correct: number };
    english: { total: number; correct: number };
  };
  badges: Badge[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'tutor';
  text: string;
  timestamp: string;
}
