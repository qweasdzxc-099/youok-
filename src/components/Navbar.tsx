import React from 'react';
import { Grade, Subject, TabType, UserStats } from '../types';
import { GRADE_LABELS } from '../data/curriculumData';
import { Sparkles, BookOpen, Calculator, Languages, Award, Flame, Star, Bot, Trophy, FileText, Bookmark } from 'lucide-react';

interface NavbarProps {
  currentGrade: Grade;
  onSelectGrade: (grade: Grade) => void;
  currentSubject: Subject;
  onSelectSubject: (subject: Subject) => void;
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  userStats: UserStats;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentGrade,
  onSelectGrade,
  currentSubject,
  onSelectSubject,
  currentTab,
  onSelectTab,
  userStats,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b-4 border-[#FF7675] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: App Title, Grade Selector & Stats */}
        <div className="flex flex-col sm:flex-row items-center justify-between py-3 gap-3">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 bg-[#FF7675] rounded-2xl flex items-center justify-center rotate-3 border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]">
              <span className="text-white text-xl font-black">A+</span>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-[#2D3436] flex items-center gap-2">
                智多星全能乐园
                <span className="text-[11px] px-2 py-0.5 rounded-lg bg-[#FFEAA7] text-[#B7950B] font-extrabold border border-[#F1C40F]">
                  一至六年级
                </span>
              </h1>
              <p className="text-xs font-bold text-[#636E72] hidden sm:block">同步新课标 • 核心资源 • 互动闯关 • AI家教</p>
            </div>
          </div>

          {/* Grade Selector & Badges */}
          <div className="flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto justify-between sm:justify-end">
            {/* Grade Dropdown */}
            <div className="relative">
              <label htmlFor="grade-select" className="sr-only">选择年级</label>
              <select
                id="grade-select"
                value={currentGrade}
                onChange={(e) => onSelectGrade(e.target.value as Grade)}
                className="appearance-none bg-[#74B9FF] hover:bg-[#0984E3] text-white text-xs sm:text-sm font-black py-2 pl-3.5 pr-8 rounded-2xl border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] cursor-pointer focus:outline-hidden transition-all"
              >
                {(Object.keys(GRADE_LABELS) as Grade[]).map((g) => (
                  <option key={g} value={g} className="bg-white text-[#2D3436]">
                    {GRADE_LABELS[g]}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white font-bold">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>

            {/* Stats Pills */}
            <div className="flex items-center space-x-2 text-xs font-black">
              <div className="flex items-center space-x-1.5 bg-[#E1F5FE] text-[#0288D1] px-3 py-1.5 rounded-full border-2 border-[#81D4FA] shadow-[2px_2px_0px_#81D4FA]">
                <span className="text-sm">⭐</span>
                <span>{userStats.stars}</span>
              </div>
              <div className="flex items-center space-x-1 bg-[#FFEAA7] text-[#D4AC0D] px-2.5 py-1.5 rounded-full border-2 border-[#F1C40F]">
                <Flame className="w-3.5 h-3.5 text-[#FF7675] fill-[#FF7675]" />
                <span>{userStats.streakDays}天</span>
              </div>
              <div className="flex items-center space-x-1 bg-[#E0E7FF] text-[#4F46E5] px-2.5 py-1.5 rounded-full border-2 border-[#6366F1] hidden md:flex">
                <Award className="w-3.5 h-3.5 text-[#6366F1]" />
                <span>Lv.{userStats.level}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Subject & Main Feature Tabs */}
        <div className="flex items-center justify-between border-t border-slate-200/60 pt-2 pb-2 overflow-x-auto no-scrollbar gap-2">
          
          {/* Subject Pills */}
          <div className="flex items-center space-x-2 bg-[#F0F2F5] p-1.5 rounded-2xl mr-2 shrink-0 border border-slate-200">
            <button
              onClick={() => onSelectSubject('chinese')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                currentSubject === 'chinese'
                  ? 'bg-[#FFEAA7] text-[#B7950B] border-2 border-[#F1C40F] shadow-[2px_2px_0px_#F1C40F]'
                  : 'text-[#636E72] hover:text-[#2D3436] hover:bg-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#D4AC0D]" />
              <span>语文</span>
            </button>
            <button
              onClick={() => onSelectSubject('math')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                currentSubject === 'math'
                  ? 'bg-[#D1FAE5] text-[#065F46] border-2 border-[#10B981] shadow-[2px_2px_0px_#10B981]'
                  : 'text-[#636E72] hover:text-[#2D3436] hover:bg-white'
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-[#059669]" />
              <span>数学</span>
            </button>
            <button
              onClick={() => onSelectSubject('english')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                currentSubject === 'english'
                  ? 'bg-[#E0E7FF] text-[#3730A3] border-2 border-[#6366F1] shadow-[2px_2px_0px_#6366F1]'
                  : 'text-[#636E72] hover:text-[#2D3436] hover:bg-white'
              }`}
            >
              <Languages className="w-3.5 h-3.5 text-[#4F46E5]" />
              <span>英语</span>
            </button>
          </div>

          {/* Navigation Tab Links */}
          <div className="flex items-center space-x-1.5 shrink-0">
            <button
              onClick={() => onSelectTab('resource')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                currentTab === 'resource'
                  ? 'bg-[#2D3436] text-white shadow-[2px_2px_0px_#2D3436]'
                  : 'text-[#636E72] hover:bg-[#F0F2F5]'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#FF7675]" />
              <span>核心资源</span>
            </button>

            <button
              onClick={() => onSelectTab('practice')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                currentTab === 'practice'
                  ? 'bg-[#FF7675] text-white shadow-[2px_2px_0px_#2D3436]'
                  : 'text-[#636E72] hover:bg-[#F0F2F5]'
              }`}
            >
              <Trophy className="w-3.5 h-3.5 text-[#FFEAA7]" />
              <span>互动练习</span>
            </button>

            <button
              onClick={() => onSelectTab('mistakes')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                currentTab === 'mistakes'
                  ? 'bg-[#2D3436] text-white shadow-[2px_2px_0px_#2D3436]'
                  : 'text-[#636E72] hover:bg-[#F0F2F5]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 text-[#FAB1A0]" />
              <span>错题本</span>
            </button>

            <button
              onClick={() => onSelectTab('tutor')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                currentTab === 'tutor'
                  ? 'bg-[#6C5CE7] text-white shadow-[2px_2px_0px_#2D3436]'
                  : 'bg-[#EFEEFF] text-[#6C5CE7] hover:bg-[#E0E7FF]'
              }`}
            >
              <Bot className="w-3.5 h-3.5 text-[#FFEAA7]" />
              <span>小智老师</span>
            </button>

            <button
              onClick={() => onSelectTab('stats')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                currentTab === 'stats'
                  ? 'bg-[#00B894] text-white shadow-[2px_2px_0px_#2D3436]'
                  : 'text-[#636E72] hover:bg-[#F0F2F5]'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-[#FFEAA7]" />
              <span>成果徽章</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
