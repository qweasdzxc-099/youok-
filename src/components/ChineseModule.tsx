import React, { useState } from 'react';
import { Grade, Poem } from '../types';
import { POEMS_DATA, CHARACTERS_DATA, ESSAY_TOPICS } from '../data/curriculumData';
import { Volume2, BookOpen, PenTool, Sparkles, CheckCircle2, RotateCcw, Send, Lightbulb, Heart, ArrowRight } from 'lucide-react';

interface ChineseModuleProps {
  grade: Grade;
  onOpenPractice: (topic?: string) => void;
}

export const ChineseModule: React.FC<ChineseModuleProps> = ({ grade, onOpenPractice }) => {
  const [activeSubTab, setActiveSubTab] = useState<'poems' | 'characters' | 'essay'>('poems');
  const [showPinyin, setShowPinyin] = useState<boolean>(true);
  const [selectedPoem, setSelectedPoem] = useState<Poem | null>(null);

  // Poetry Game state
  const [gamePoem, setGamePoem] = useState<Poem | null>(null);
  const [shuffledLines, setShuffledLines] = useState<string[]>([]);
  const [userLines, setUserLines] = useState<string[]>([]);
  const [gameFeedback, setGameFeedback] = useState<{ isSuccess?: boolean; message?: string } | null>(null);

  // AI Essay evaluation state
  const [essayTitle, setEssayTitle] = useState('');
  const [essayContent, setEssayContent] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [essayResult, setEssayResult] = useState<any>(null);
  const [evalError, setEvalError] = useState<string | null>(null);

  const poems = POEMS_DATA[grade] || POEMS_DATA.G1;
  const characters = CHARACTERS_DATA[grade] || CHARACTERS_DATA.G1;
  const essayTopics = ESSAY_TOPICS[grade] || ESSAY_TOPICS.G1;

  // Speech synthesis for pronunciation
  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Start Poetry Game
  const startPoetryGame = (p: Poem) => {
    setGamePoem(p);
    const shuffled = [...p.lines].sort(() => Math.random() - 0.5);
    setShuffledLines(shuffled);
    setUserLines([]);
    setGameFeedback(null);
  };

  const handlePickLine = (line: string, index: number) => {
    setUserLines([...userLines, line]);
    setShuffledLines(shuffledLines.filter((_, i) => i !== index));
  };

  const handleResetGame = () => {
    if (gamePoem) {
      startPoetryGame(gamePoem);
    }
  };

  const handleCheckGame = () => {
    if (!gamePoem) return;
    const isCorrect = userLines.every((line, idx) => line === gamePoem.lines[idx]);
    if (isCorrect && userLines.length === gamePoem.lines.length) {
      setGameFeedback({
        isSuccess: true,
        message: '🎉 太棒啦！古诗排列完全正确，背诵满分！',
      });
    } else {
      setGameFeedback({
        isSuccess: false,
        message: '做得很棒，但顺序有一点点偏差，点击重试再接再厉哦！',
      });
    }
  };

  // Submit Essay to AI Evaluator
  const handleEvaluateEssay = async () => {
    if (!essayContent.trim()) return;
    setIsEvaluating(true);
    setEvalError(null);
    setEssayResult(null);

    try {
      const res = await fetch('/api/ai/essay-evaluation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: essayTitle || '无题',
          content: essayContent,
          grade,
        }),
      });

      const data = await res.json();
      if (res.ok && data.evaluation) {
        setEssayResult(data.evaluation);
      } else {
        setEvalError(data.error || '批改失败，请稍后再试。');
      }
    } catch (err: any) {
      setEvalError('网络错误或后台服务未就绪。');
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub Tabs Navigation */}
      <div className="flex items-center justify-between bg-[#FFEAA7] p-2 rounded-2xl border-4 border-[#F1C40F] shadow-[4px_4px_0px_#F1C40F] flex-wrap gap-2">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveSubTab('poems')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeSubTab === 'poems'
                ? 'bg-[#FF7675] text-white border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]'
                : 'text-[#B7950B] hover:bg-white/80'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>必背古诗词 ({poems.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('characters')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeSubTab === 'characters'
                ? 'bg-[#FF7675] text-white border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]'
                : 'text-[#B7950B] hover:bg-white/80'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>生字拼音卡</span>
          </button>
          <button
            onClick={() => setActiveSubTab('essay')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeSubTab === 'essay'
                ? 'bg-[#FF7675] text-white border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]'
                : 'text-[#B7950B] hover:bg-white/80'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-200" />
            <span>作文与AI批改</span>
          </button>
        </div>

        <button
          onClick={() => onOpenPractice('古诗词与语文综合')}
          className="bg-[#2D3436] hover:bg-[#1e2324] text-white px-4 py-2 rounded-xl text-xs font-black flex items-center space-x-1 shadow-[2px_2px_0px_#2D3436] transition-all ml-auto cursor-pointer"
        >
          <span>做几道语文题</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#FFEAA7]" />
        </button>
      </div>

      {/* TAB 1: 必背古诗词 */}
      {activeSubTab === 'poems' && (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-bold text-slate-800">注音显示模式：</span>
              <button
                onClick={() => setShowPinyin(!showPinyin)}
                className={`px-3 py-1 text-xs font-bold rounded-lg border transition-all ${
                  showPinyin
                    ? 'bg-amber-100 border-amber-300 text-amber-900'
                    : 'bg-slate-100 border-slate-300 text-slate-600'
                }`}
              >
                {showPinyin ? '已显示拼音 🔤' : '隐藏拼音 (纯汉字模式)'}
              </button>
            </div>
          </div>

          {/* Poem List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {poems.map((poem) => (
              <div
                key={poem.id}
                className="bg-white rounded-[28px] border-4 border-[#F1C40F] p-6 shadow-[6px_6px_0px_#F1C40F] hover:shadow-[8px_8px_0px_#F1C40F] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b-2 border-[#FFEAA7] pb-3 mb-4">
                    <div>
                      {showPinyin && poem.pinyinTitle && (
                        <p className="text-xs font-bold text-[#D4AC0D] tracking-wider mb-0.5 font-mono">
                          {poem.pinyinTitle}
                        </p>
                      )}
                      <h3 className="text-xl font-black text-[#2D3436] tracking-wide">
                        《{poem.title}》
                      </h3>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs bg-[#FFEAA7] text-[#B7950B] font-extrabold px-3 py-1 rounded-xl border border-[#F1C40F]">
                        〔{poem.dynasty}〕{poem.author}
                      </span>
                      <button
                        onClick={() => handleSpeak(`${poem.title}。${poem.author}。${poem.lines.join('，')}`)}
                        className="p-2 rounded-xl bg-[#FFEAA7] hover:bg-[#F1C40F] text-[#B7950B] hover:text-white border border-[#F1C40F] transition-all cursor-pointer"
                        title="朗读古诗"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Poem Content */}
                  <div className="space-y-2 py-3 text-center bg-[#FFF9DB] rounded-2xl p-4 border-2 border-[#FAB005]">
                    {poem.lines.map((line, idx) => (
                      <div key={idx} className="leading-relaxed">
                        {showPinyin && poem.pinyinLines && poem.pinyinLines[idx] && (
                          <p className="text-xs text-[#D4AC0D] font-bold tracking-widest font-mono">
                            {poem.pinyinLines[idx]}
                          </p>
                        )}
                        <p className="text-base sm:text-lg font-black text-[#2D3436] tracking-widest">
                          {line}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Translation Accordion */}
                  <div className="mt-4 space-y-2 text-xs font-medium">
                    <div className="bg-[#F8F9FA] p-3 rounded-2xl border border-slate-200">
                      <span className="font-black text-[#B7950B]">【白话译文】</span>
                      <p className="text-[#636E72] mt-1 leading-relaxed font-bold">{poem.translation}</p>
                    </div>
                    <div className="bg-[#FFEAA7]/40 p-3 rounded-2xl border border-[#F1C40F]/50">
                      <span className="font-black text-[#B7950B]">【诗词赏析】</span>
                      <p className="text-[#744210] mt-1 leading-relaxed font-bold">{poem.appreciation}</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Action: Game */}
                <div className="mt-5 pt-3 border-t-2 border-[#FFEAA7] flex justify-end">
                  <button
                    onClick={() => startPoetryGame(poem)}
                    className="bg-[#FF7675] hover:bg-[#ff5e5d] text-white text-xs font-black px-4 py-2.5 rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] flex items-center space-x-1.5 transition-all cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FFEAA7]" />
                    <span>古诗连线背诵挑战</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Poetry Line Sorting Game Modal */}
          {gamePoem && (
            <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-amber-200 space-y-5 animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                    古诗句连线排序：《{gamePoem.title}》
                  </h3>
                  <button
                    onClick={() => setGamePoem(null)}
                    className="text-slate-400 hover:text-slate-600 font-bold text-xl px-2"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-xs text-slate-600">
                  点击下方的古诗乱序句，将其依次按正确顺序组合到上面！
                </p>

                {/* User Answer Container */}
                <div className="bg-amber-50/80 p-4 rounded-2xl border-2 border-dashed border-amber-300 min-h-32 space-y-2">
                  <p className="text-xs font-bold text-amber-800 mb-2">已选排列（按顺序）：</p>
                  {userLines.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-4">请点击下方诗句按钮加入此处...</p>
                  ) : (
                    userLines.map((line, idx) => (
                      <div
                        key={idx}
                        className="bg-white px-3 py-2 rounded-xl text-sm font-bold text-amber-900 shadow-xs flex items-center justify-between"
                      >
                        <span>
                          {idx + 1}. {line}
                        </span>
                        <span className="text-xs text-amber-500 font-normal">已选</span>
                      </div>
                    ))
                  )}
                </div>

                {/* Shuffled Options */}
                {shuffledLines.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-700">请挑选下一句：</p>
                    <div className="grid grid-cols-1 gap-2">
                      {shuffledLines.map((line, idx) => (
                        <button
                          key={idx}
                          onClick={() => handlePickLine(line, idx)}
                          className="bg-slate-50 hover:bg-amber-100 text-slate-800 font-medium py-2 px-3 rounded-xl border border-slate-200 hover:border-amber-300 text-sm text-left transition-all"
                        >
                          + {line}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Feedback */}
                {gameFeedback && (
                  <div
                    className={`p-3 rounded-xl text-xs font-bold ${
                      gameFeedback.isSuccess ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {gameFeedback.message}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={handleResetGame}
                    className="flex items-center space-x-1 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 px-3 py-2 rounded-xl"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>重新排列</span>
                  </button>

                  <div className="flex space-x-2">
                    {userLines.length === gamePoem.lines.length && (
                      <button
                        onClick={handleCheckGame}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs"
                      >
                        验证答案
                      </button>
                    )}
                    <button
                      onClick={() => setGamePoem(null)}
                      className="bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold px-4 py-2 rounded-xl"
                    >
                      关闭
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: 生字拼音卡 */}
      {activeSubTab === 'characters' && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-800">新课标核心生字表</h3>
              <p className="text-xs text-slate-500">点击小喇叭可播放标准汉语拼音发音</p>
            </div>
            <span className="text-xs bg-amber-100 text-amber-800 font-bold px-3 py-1 rounded-full">
              共收录 {characters.length} 核心生字
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {characters.map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-b from-amber-50/60 to-white rounded-2xl border border-amber-200 p-5 shadow-xs hover:shadow-md transition-all space-y-3 relative group"
              >
                <button
                  onClick={() => handleSpeak(`${item.char}，拼音：${item.pinyin}`)}
                  className="absolute top-3 right-3 p-2 rounded-xl bg-amber-100 text-amber-800 hover:bg-amber-200 transition-all"
                  title="播放发音"
                >
                  <Volume2 className="w-4 h-4" />
                </button>

                {/* Big Character Card */}
                <div className="text-center pt-2">
                  <span className="text-sm font-bold font-mono text-amber-700 bg-amber-100/70 px-2 py-0.5 rounded-md">
                    {item.pinyin}
                  </span>
                  <div className="w-20 h-20 mx-auto my-2 bg-white rounded-2xl border-2 border-amber-300 flex items-center justify-center text-4xl font-bold font-serif text-slate-900 shadow-inner">
                    {item.char}
                  </div>
                  <div className="flex items-center justify-center space-x-3 text-xs text-slate-600">
                    <span>偏旁：<strong className="text-slate-800">{item.radical}</strong></span>
                    <span>笔画：<strong className="text-slate-800">{item.strokes}画</strong></span>
                  </div>
                </div>

                {/* Words & Examples */}
                <div className="bg-white p-3 rounded-xl border border-amber-100 space-y-1.5 text-xs">
                  <p className="text-slate-700">
                    <span className="font-bold text-amber-800">组词：</span>
                    {item.words.join('、')}
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    <span className="font-bold text-amber-800">造句：</span>
                    {item.sentence}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: 作文与 AI 智能批改 */}
      {activeSubTab === 'essay' && (
        <div className="space-y-6">
          {/* Top: Essay Outlines for current Grade */}
          <div className="bg-amber-50/60 p-5 rounded-2xl border border-amber-200 space-y-4">
            <h3 className="text-base font-bold text-amber-950 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-600" />
              当前年级写作指引与好词好句
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {essayTopics.map((topic) => (
                <div key={topic.id} className="bg-white p-4 rounded-xl border border-amber-200/80 shadow-xs space-y-2">
                  <h4 className="font-bold text-slate-900 text-sm">《{topic.title}》写作思路：</h4>
                  <p className="text-xs text-slate-600">{topic.prompt}</p>

                  <div className="bg-amber-50/50 p-2.5 rounded-lg border border-amber-100 text-xs text-amber-900 space-y-1">
                    <p className="font-bold">提纲建议：</p>
                    {topic.sampleOutline.map((item, i) => (
                      <p key={i} className="pl-2">
                        • {item}
                      </p>
                    ))}
                  </div>

                  <div className="text-xs pt-1">
                    <span className="font-bold text-amber-800">推荐积累好词：</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {topic.goodWords.map((w, idx) => (
                        <span key={idx} className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md font-medium">
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Essay Evaluator Input Box */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500 animate-spin" />
                小智老师 AI 作文智能批改器
              </h3>
              <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                输入写好的小作文，获得名师点评与改进建议
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">作文题目：</label>
                <input
                  type="text"
                  placeholder="例如：我最喜欢的小动物"
                  value={essayTitle}
                  onChange={(e) => setEssayTitle(e.target.value)}
                  className="w-full text-sm font-medium border border-slate-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">作文正文：</label>
                <textarea
                  rows={6}
                  placeholder="把写好的作文黏贴或输入到这里..."
                  value={essayContent}
                  onChange={(e) => setEssayContent(e.target.value)}
                  className="w-full text-sm border border-slate-300 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 focus:outline-hidden leading-relaxed"
                />
              </div>

              <button
                onClick={handleEvaluateEssay}
                disabled={isEvaluating || !essayContent.trim()}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold py-2.5 rounded-xl flex items-center justify-center space-x-2 shadow-xs transition-all disabled:opacity-50 cursor-pointer"
              >
                {isEvaluating ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>小智老师正在认真审阅批改中...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>提交给小智老师批改</span>
                  </>
                )}
              </button>
            </div>

            {evalError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 font-semibold">
                {evalError}
              </div>
            )}

            {/* AI Evaluation Output */}
            {essayResult && (
              <div className="mt-6 bg-gradient-to-br from-amber-50 via-orange-50/30 to-amber-50 p-5 rounded-2xl border-2 border-amber-300 space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center justify-between border-b border-amber-200/80 pb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white font-black text-xl flex items-center justify-center shadow-md">
                      {essayResult.score}分
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">批改结果报告</h4>
                      <p className="text-xs text-amber-800">目标阶段：小学{grade}作文点评</p>
                    </div>
                  </div>
                  <Heart className="w-6 h-6 text-rose-500 fill-rose-100" />
                </div>

                {/* Overall comment */}
                <div className="bg-white p-3.5 rounded-xl border border-amber-200 text-xs space-y-1">
                  <p className="font-bold text-amber-900">【名师寄语与总评】</p>
                  <p className="text-slate-700 leading-relaxed">{essayResult.overallComment}</p>
                </div>

                {/* Highlights */}
                {essayResult.highlights && essayResult.highlights.length > 0 && (
                  <div className="bg-emerald-50/80 p-3.5 rounded-xl border border-emerald-200 text-xs space-y-1">
                    <p className="font-bold text-emerald-900 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      精彩闪光点（好词佳句）：
                    </p>
                    <ul className="list-disc pl-5 text-emerald-900 space-y-1">
                      {essayResult.highlights.map((h: string, i: number) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Suggestions */}
                {essayResult.suggestions && essayResult.suggestions.length > 0 && (
                  <div className="bg-blue-50/80 p-3.5 rounded-xl border border-blue-200 text-xs space-y-1">
                    <p className="font-bold text-blue-900 flex items-center gap-1">
                      <Lightbulb className="w-4 h-4 text-blue-600" />
                      修改提升建议：
                    </p>
                    <ul className="list-disc pl-5 text-blue-900 space-y-1">
                      {essayResult.suggestions.map((s: string, i: number) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Model paragraph */}
                {essayResult.modelParagraph && (
                  <div className="bg-purple-50/80 p-3.5 rounded-xl border border-purple-200 text-xs space-y-1">
                    <p className="font-bold text-purple-900">【优秀范文优化片段】</p>
                    <p className="text-purple-950 leading-relaxed font-serif">{essayResult.modelParagraph}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
