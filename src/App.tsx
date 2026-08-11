import React, { useState, useEffect } from 'react';
import { Grade, Subject, TabType, UserStats, MistakeRecord, Badge } from './types';
import { Navbar } from './components/Navbar';
import { ChineseModule } from './components/ChineseModule';
import { MathModule } from './components/MathModule';
import { EnglishModule } from './components/EnglishModule';
import { InteractiveQuiz } from './components/InteractiveQuiz';
import { MistakesNotebook } from './components/MistakesNotebook';
import { AITutorChat } from './components/AITutorChat';
import { StatsOverview } from './components/StatsOverview';
import { Sparkles, Trophy, BookOpen, Calculator, Languages, Bot, ArrowRight, Heart, Award } from 'lucide-react';

const INITIAL_BADGES: Badge[] = [
  { id: 'b1', name: '智学起航', icon: '🚀', description: '第一次开启学习之旅', unlocked: true },
  { id: 'b2', name: '古诗通关王', icon: '📜', description: '背诵并排列正确3首古诗', unlocked: false },
  { id: 'b3', name: '口算小霸王', icon: '🧮', description: '速算答对10道题目', unlocked: false },
  { id: 'b4', name: '全优小学霸', icon: '🌟', description: '练习正确率达到90%以上', unlocked: false },
];

export default function App() {
  const [currentGrade, setCurrentGrade] = useState<Grade>('G1');
  const [currentSubject, setCurrentSubject] = useState<Subject>('chinese');
  const [currentTab, setCurrentTab] = useState<TabType>('resource');
  const [practiceTopic, setPracticeTopic] = useState<string | undefined>(undefined);

  // User Stats state
  const [userStats, setUserStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('primary_hub_user_stats');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return {
      stars: 12,
      exp: 150,
      level: 2,
      streakDays: 3,
      totalPracticed: 18,
      correctCount: 16,
      subjectStats: {
        chinese: { total: 6, correct: 5 },
        math: { total: 7, correct: 6 },
        english: { total: 5, correct: 5 },
      },
      badges: INITIAL_BADGES,
    };
  });

  // Mistakes notebook state
  const [mistakes, setMistakes] = useState<MistakeRecord[]>(() => {
    const saved = localStorage.getItem('primary_hub_mistakes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return [];
  });

  // Save state
  useEffect(() => {
    localStorage.setItem('primary_hub_user_stats', JSON.stringify(userStats));
  }, [userStats]);

  useEffect(() => {
    localStorage.setItem('primary_hub_mistakes', JSON.stringify(mistakes));
  }, [mistakes]);

  // Open practice mode with topic filter
  const handleOpenPracticeWithTopic = (topic?: string) => {
    setPracticeTopic(topic);
    setCurrentTab('practice');
  };

  // Add mistake record
  const handleAddMistake = (newMistake: MistakeRecord) => {
    setMistakes((prev) => [newMistake, ...prev]);
  };

  // Remove mistake record
  const handleRemoveMistake = (id: string) => {
    setMistakes((prev) => prev.filter((m) => m.id !== id));
  };

  const handleClearAllMistakes = () => {
    setMistakes([]);
  };

  // Handle Finish Quiz
  const handleFinishQuiz = (correctCount: number, totalCount: number) => {
    setUserStats((prev) => {
      const addedStars = correctCount * 2;
      const addedExp = correctCount * 15;
      const newTotalPracticed = prev.totalPracticed + totalCount;
      const newCorrectCount = prev.correctCount + correctCount;

      const newSubjectStats = { ...prev.subjectStats };
      newSubjectStats[currentSubject] = {
        total: newSubjectStats[currentSubject].total + totalCount,
        correct: newSubjectStats[currentSubject].correct + correctCount,
      };

      let newLevel = prev.level;
      let newExp = prev.exp + addedExp;
      if (newExp >= newLevel * 100) {
        newExp = newExp - newLevel * 100;
        newLevel += 1;
      }

      // Check badges
      const updatedBadges = prev.badges.map((badge) => {
        if (badge.id === 'b3' && newSubjectStats.math.correct >= 10) {
          return { ...badge, unlocked: true };
        }
        if (badge.id === 'b4' && newTotalPracticed > 10 && newCorrectCount / newTotalPracticed >= 0.9) {
          return { ...badge, unlocked: true };
        }
        return badge;
      });

      return {
        ...prev,
        stars: prev.stars + addedStars,
        exp: newExp,
        level: newLevel,
        totalPracticed: newTotalPracticed,
        correctCount: newCorrectCount,
        subjectStats: newSubjectStats,
        badges: updatedBadges,
      };
    });
  };

  return (
    <div className="min-h-screen bg-[#FDFCF0] text-[#2D3436] font-sans selection:bg-[#FFEAA7] flex flex-col">
      {/* Header */}
      <Navbar
        currentGrade={currentGrade}
        onSelectGrade={(grade) => {
          setCurrentGrade(grade);
          setPracticeTopic(undefined);
        }}
        currentSubject={currentSubject}
        onSelectSubject={(subject) => {
          setCurrentSubject(subject);
          setPracticeTopic(undefined);
        }}
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        userStats={userStats}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Banner Hero - Vibrant Pop Card */}
        <div className="bg-white rounded-[32px] border-4 border-[#2D3436] p-6 sm:p-8 text-[#2D3436] shadow-[8px_8px_0px_#2D3436] relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center space-x-2 bg-[#FFEAA7] text-[#B7950B] px-3.5 py-1 rounded-xl text-xs font-black border-2 border-[#F1C40F]">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AC0D]" />
                <span>小学{currentGrade.replace('G', '')}年级同步考点 • {currentSubject === 'chinese' ? '语文' : currentSubject === 'math' ? '数学' : '英语'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#2D3436]">
                智多星快乐学习，全科冲刺 A+ 拿高分！
              </h2>
              <p className="text-xs sm:text-sm text-[#636E72] font-bold leading-relaxed">
                包含小学一到六年级语文（拼音生字/古诗/作文）、数学（公式/速算/拆解）、英语（词汇/日常对话），内置 AI 智能导学与极速互动答题！
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center space-x-3 w-full md:w-auto shrink-0 pt-2 md:pt-0">
              <button
                onClick={() => setCurrentTab('practice')}
                className="bg-[#FF7675] hover:bg-[#ff5e5d] text-white text-xs sm:text-sm font-black px-5 py-3 rounded-2xl border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] transition-all flex items-center space-x-2 cursor-pointer active:translate-y-0.5 active:shadow-[1px_1px_0px_#2D3436]"
              >
                <Trophy className="w-4 h-4 text-[#FFEAA7]" />
                <span>进入互动闯关</span>
              </button>
              <button
                onClick={() => setCurrentTab('tutor')}
                className="bg-[#6C5CE7] hover:bg-[#5849BE] text-white text-xs sm:text-sm font-black px-4 py-3 rounded-2xl border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] transition-all flex items-center space-x-2 cursor-pointer active:translate-y-0.5 active:shadow-[1px_1px_0px_#2D3436]"
              >
                <Bot className="w-4 h-4 text-[#FFEAA7]" />
                <span>向小智老师提问</span>
              </button>
            </div>
          </div>

          {/* Decorative shapes */}
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-[#E1F5FE] rounded-full border-4 border-[#81D4FA] pointer-events-none opacity-60" />
        </div>

        {/* TAB CONTENT: 1. CORE RESOURCES (核心资源) */}
        {currentTab === 'resource' && (
          <div>
            {currentSubject === 'chinese' && (
              <ChineseModule grade={currentGrade} onOpenPractice={handleOpenPracticeWithTopic} />
            )}
            {currentSubject === 'math' && (
              <MathModule grade={currentGrade} onOpenPractice={handleOpenPracticeWithTopic} />
            )}
            {currentSubject === 'english' && (
              <EnglishModule grade={currentGrade} onOpenPractice={handleOpenPracticeWithTopic} />
            )}
          </div>
        )}

        {/* TAB CONTENT: 2. INTERACTIVE PRACTICE (互动练习) */}
        {currentTab === 'practice' && (
          <InteractiveQuiz
            grade={currentGrade}
            subject={currentSubject}
            topicFilter={practiceTopic}
            onFinishQuiz={handleFinishQuiz}
            onAddMistake={handleAddMistake}
          />
        )}

        {/* TAB CONTENT: 3. MISTAKES NOTEBOOK (错题本) */}
        {currentTab === 'mistakes' && (
          <MistakesNotebook
            mistakes={mistakes}
            onRemoveMistake={handleRemoveMistake}
            onClearAll={handleClearAllMistakes}
          />
        )}

        {/* TAB CONTENT: 4. AI TUTOR CHAT (小智老师) */}
        {currentTab === 'tutor' && (
          <AITutorChat grade={currentGrade} subject={currentSubject} />
        )}

        {/* TAB CONTENT: 5. STATS OVERVIEW (成果徽章) */}
        {currentTab === 'stats' && <StatsOverview stats={userStats} />}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500 space-y-2">
          <p className="font-semibold text-slate-700 flex items-center justify-center gap-1">
            小学全科智学乐园 • 一至六年级语文/数学/英语好帮手
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </p>
          <p>新课标同步知识点 • 交互式互动练习 • AI 智能名师辅导</p>
        </div>
      </footer>
    </div>
  );
}
