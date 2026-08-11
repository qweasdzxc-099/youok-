import React from 'react';
import { UserStats, Badge } from '../types';
import { Trophy, Award, Flame, Star, Target, CheckCircle2, BookOpen, Calculator, Languages, Sparkles } from 'lucide-react';

interface StatsOverviewProps {
  stats: UserStats;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ stats }) => {
  const nextLevelExp = stats.level * 100;
  const expPercentage = Math.min(100, Math.round((stats.exp / nextLevelExp) * 100));

  const totalSubjectPracticed =
    stats.subjectStats.chinese.total +
    stats.subjectStats.math.total +
    stats.subjectStats.english.total;

  const totalSubjectCorrect =
    stats.subjectStats.chinese.correct +
    stats.subjectStats.math.correct +
    stats.subjectStats.english.correct;

  const overallAccuracy =
    totalSubjectPracticed > 0
      ? Math.round((totalSubjectCorrect / totalSubjectPracticed) * 100)
      : 0;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Level & Streak Top Banner */}
      <div className="bg-[#FFEAA7] rounded-[32px] border-4 border-[#2D3436] p-6 text-[#2D3436] shadow-[8px_8px_0px_#2D3436] relative overflow-hidden space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-white border-2 border-[#2D3436] flex items-center justify-center text-3xl font-black shadow-[3px_3px_0px_#2D3436]">
              🎖️
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-wide flex items-center gap-2 text-[#2D3436]">
                等级 Lv.{stats.level} 智学小达人
              </h3>
              <p className="text-xs text-[#744210] font-bold">连续打卡学习 {stats.streakDays} 天，获得了 {stats.stars} 颗智慧之星！</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 bg-white px-4 py-2.5 rounded-2xl border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436]">
            <Flame className="w-6 h-6 text-[#FF7675] fill-[#FF7675]" />
            <div>
              <span className="text-[10px] text-[#636E72] font-black uppercase block">打卡状态</span>
              <span className="text-sm font-black text-[#2D3436]">今日已完成学习 🎉</span>
            </div>
          </div>
        </div>

        {/* EXP Progress Bar */}
        <div className="space-y-1 relative z-10 pt-2">
          <div className="flex justify-between text-xs font-black text-[#744210]">
            <span>经验值 EXP ({stats.exp} / {nextLevelExp})</span>
            <span>距离下一级还差 {nextLevelExp - stats.exp} EXP</span>
          </div>
          <div className="w-full bg-white h-4 rounded-full overflow-hidden p-0.5 border-2 border-[#2D3436]">
            <div
              className="bg-[#FF7675] h-full rounded-full transition-all duration-500"
              style={{ width: `${expPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3 Core Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border-3 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-[#FFEAA7] text-[#B7950B] border border-[#F1C40F] flex items-center justify-center">
            <Star className="w-6 h-6 fill-[#F1C40F]" />
          </div>
          <div>
            <span className="text-xs text-[#636E72] font-bold block">累计积累星星</span>
            <span className="text-2xl font-black text-[#2D3436]">{stats.stars} 颗</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border-3 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-[#E1F5FE] text-[#0288D1] border border-[#81D4FA] flex items-center justify-center">
            <Target className="w-6 h-6 text-[#0288D1]" />
          </div>
          <div>
            <span className="text-xs text-[#636E72] font-bold block">累计完成练习题</span>
            <span className="text-2xl font-black text-[#2D3436]">{totalSubjectPracticed} 道</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border-3 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-[#E8F8F5] text-[#00B894] border border-[#55E6C1] flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-[#00B894]" />
          </div>
          <div>
            <span className="text-xs text-[#636E72] font-bold block">综合答题正确率</span>
            <span className="text-2xl font-black text-[#2D3436]">{overallAccuracy}%</span>
          </div>
        </div>
      </div>

      {/* Subject Accuracy Breakdown */}
      <div className="bg-white p-6 sm:p-8 rounded-[32px] border-4 border-[#2D3436] shadow-[8px_8px_0px_#2D3436] space-y-4">
        <h3 className="text-lg font-black text-[#2D3436] flex items-center gap-2">
          <Trophy className="w-5 h-5 text-[#FF7675]" />
          三大学科能力看板
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Chinese */}
          <div className="bg-[#FFF9DB] p-4 rounded-2xl border-2 border-[#FAB005] space-y-2">
            <div className="flex items-center justify-between text-[#B7950B]">
              <span className="font-black flex items-center gap-1.5 text-sm">
                <BookOpen className="w-4 h-4 text-[#D4AC0D]" /> 语文
              </span>
              <span className="text-xs font-black bg-[#FFEAA7] px-2.5 py-0.5 rounded-lg border border-[#F1C40F]">
                已做 {stats.subjectStats.chinese.total} 题
              </span>
            </div>
            <div className="text-2xl font-black text-[#2D3436]">
              {stats.subjectStats.chinese.total > 0
                ? Math.round((stats.subjectStats.chinese.correct / stats.subjectStats.chinese.total) * 100)
                : 100}% 正确率
            </div>
          </div>

          {/* Math */}
          <div className="bg-[#E1F5FE] p-4 rounded-2xl border-2 border-[#81D4FA] space-y-2">
            <div className="flex items-center justify-between text-[#0288D1]">
              <span className="font-black flex items-center gap-1.5 text-sm">
                <Calculator className="w-4 h-4 text-[#0288D1]" /> 数学
              </span>
              <span className="text-xs font-black bg-[#E1F5FE] px-2.5 py-0.5 rounded-lg border border-[#81D4FA]">
                已做 {stats.subjectStats.math.total} 题
              </span>
            </div>
            <div className="text-2xl font-black text-[#2D3436]">
              {stats.subjectStats.math.total > 0
                ? Math.round((stats.subjectStats.math.correct / stats.subjectStats.math.total) * 100)
                : 100}% 正确率
            </div>
          </div>

          {/* English */}
          <div className="bg-[#E8F8F5] p-4 rounded-2xl border-2 border-[#55E6C1] space-y-2">
            <div className="flex items-center justify-between text-[#006241]">
              <span className="font-black flex items-center gap-1.5 text-sm">
                <Languages className="w-4 h-4 text-[#00B894]" /> 英语
              </span>
              <span className="text-xs font-black bg-[#E8F8F5] px-2.5 py-0.5 rounded-lg border border-[#55E6C1]">
                已做 {stats.subjectStats.english.total} 题
              </span>
            </div>
            <div className="text-2xl font-black text-[#2D3436]">
              {stats.subjectStats.english.total > 0
                ? Math.round((stats.subjectStats.english.correct / stats.subjectStats.english.total) * 100)
                : 100}% 正确率
            </div>
          </div>
        </div>
      </div>

      {/* Badges Collection */}
      <div className="bg-white p-6 sm:p-8 rounded-[32px] border-4 border-[#2D3436] shadow-[8px_8px_0px_#2D3436] space-y-4">
        <h3 className="text-lg font-black text-[#2D3436] flex items-center gap-2">
          <Award className="w-5 h-5 text-[#6C5CE7]" />
          成就徽章大奖墙 ({stats.badges.filter((b) => b.unlocked).length} / {stats.badges.length})
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-4 rounded-2xl border-3 text-center space-y-2 transition-all ${
                badge.unlocked
                  ? 'bg-[#FFEAA7] border-[#2D3436] shadow-[3px_3px_0px_#2D3436]'
                  : 'bg-slate-100 border-slate-300 opacity-50 grayscale'
              }`}
            >
              <div className="text-3xl">{badge.icon}</div>
              <div>
                <h4 className="font-black text-[#2D3436] text-xs sm:text-sm">{badge.name}</h4>
                <p className="text-[10px] text-[#636E72] font-bold mt-0.5 leading-tight">{badge.description}</p>
              </div>
              {badge.unlocked ? (
                <span className="inline-block text-[10px] bg-[#FF7675] text-white font-black px-2.5 py-0.5 rounded-xl border border-[#2D3436]">
                  已解锁 ✨
                </span>
              ) : (
                <span className="inline-block text-[10px] bg-slate-200 text-slate-600 font-bold px-2 py-0.5 rounded-xl">
                  未解锁
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
