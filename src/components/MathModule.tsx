import React, { useState } from 'react';
import { Grade } from '../types';
import { MATH_FORMULAS } from '../data/curriculumData';
import { Calculator, Sparkles, Send, ArrowRight, Lightbulb, CheckCircle2, Clock, Zap } from 'lucide-react';

interface MathModuleProps {
  grade: Grade;
  onOpenPractice: (topic?: string) => void;
}

export const MathModule: React.FC<MathModuleProps> = ({ grade, onOpenPractice }) => {
  const [activeSubTab, setActiveSubTab] = useState<'formulas' | 'speedMath' | 'solver'>('formulas');

  // Speed Mental Math Game state
  const [speedQuestion, setSpeedQuestion] = useState<{ num1: number; num2: number; op: string; ans: number } | null>(null);
  const [userSpeedAns, setUserSpeedAns] = useState('');
  const [speedScore, setSpeedScore] = useState(0);
  const [speedStreak, setSpeedStreak] = useState(0);
  const [speedMsg, setSpeedMsg] = useState<string | null>(null);

  // AI Math Step Solver state
  const [mathQuestionInput, setMathQuestionInput] = useState('');
  const [isSolving, setIsSolving] = useState(false);
  const [solveResult, setSolveResult] = useState<any>(null);
  const [solveError, setSolveError] = useState<string | null>(null);

  const formulas = MATH_FORMULAS[grade] || MATH_FORMULAS.G1;

  // Generate random mental math problem appropriate for selected grade
  const generateSpeedProblem = () => {
    let n1 = 0, n2 = 0, op = '+', ans = 0;
    if (grade === 'G1') {
      n1 = Math.floor(Math.random() * 10) + 1;
      n2 = Math.floor(Math.random() * 10) + 1;
      op = Math.random() > 0.5 ? '+' : '-';
      if (op === '-') {
        if (n1 < n2) [n1, n2] = [n2, n1];
        ans = n1 - n2;
      } else {
        ans = n1 + n2;
      }
    } else if (grade === 'G2') {
      // Multiplication 1x1 ~ 9x9
      n1 = Math.floor(Math.random() * 9) + 1;
      n2 = Math.floor(Math.random() * 9) + 1;
      op = '×';
      ans = n1 * n2;
    } else if (grade === 'G3' || grade === 'G4') {
      // 2-digit addition or multiplication
      n1 = Math.floor(Math.random() * 40) + 10;
      n2 = Math.floor(Math.random() * 30) + 5;
      op = Math.random() > 0.5 ? '+' : '×';
      ans = op === '+' ? n1 + n2 : n1 * n2;
    } else {
      // G5 & G6: decimals or equations
      n1 = Math.floor(Math.random() * 50) + 10;
      n2 = Math.floor(Math.random() * 20) + 2;
      op = Math.random() > 0.5 ? '×' : '+';
      ans = op === '+' ? n1 + n2 : n1 * n2;
    }

    setSpeedQuestion({ num1: n1, num2: n2, op, ans });
    setUserSpeedAns('');
    setSpeedMsg(null);
  };

  const handleStartSpeedMath = () => {
    setSpeedScore(0);
    setSpeedStreak(0);
    generateSpeedProblem();
  };

  const handleSubmitSpeedAns = (e: React.FormEvent) => {
    e.preventDefault();
    if (!speedQuestion) return;
    const userVal = parseFloat(userSpeedAns.trim());
    if (userVal === speedQuestion.ans) {
      setSpeedScore((prev) => prev + 10);
      setSpeedStreak((prev) => prev + 1);
      setSpeedMsg('✨ 完全正确！+10分');
      setTimeout(() => {
        generateSpeedProblem();
      }, 700);
    } else {
      setSpeedStreak(0);
      setSpeedMsg(`打错啦，${speedQuestion.num1} ${speedQuestion.op} ${speedQuestion.num2} = ${speedQuestion.ans}`);
    }
  };

  // AI Math Step Solver
  const handleSolveMathProblem = async () => {
    if (!mathQuestionInput.trim()) return;
    setIsSolving(true);
    setSolveError(null);
    setSolveResult(null);

    try {
      const res = await fetch('/api/ai/math-explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: mathQuestionInput,
          grade,
        }),
      });

      const data = await res.json();
      if (res.ok && data.explanation) {
        setSolveResult(data.explanation);
      } else {
        setSolveError(data.error || '解析生成失败，请稍后重试。');
      }
    } catch (err) {
      setSolveError('网络请求错误或后台未正常响应。');
    } finally {
      setIsSolving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Navigation Subtabs */}
      <div className="flex items-center justify-between bg-[#D1FAE5] p-2 rounded-2xl border-4 border-[#10B981] shadow-[4px_4px_0px_#10B981] flex-wrap gap-2">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveSubTab('formulas')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeSubTab === 'formulas'
                ? 'bg-[#10B981] text-white border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]'
                : 'text-[#065F46] hover:bg-white/80'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>核心公式与定理 ({formulas.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('speedMath')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeSubTab === 'speedMath'
                ? 'bg-[#10B981] text-white border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]'
                : 'text-[#065F46] hover:bg-white/80'
            }`}
          >
            <Zap className="w-4 h-4 text-[#FFEAA7]" />
            <span>口算速算挑战</span>
          </button>
          <button
            onClick={() => setActiveSubTab('solver')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeSubTab === 'solver'
                ? 'bg-[#10B981] text-white border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]'
                : 'text-[#065F46] hover:bg-white/80'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#FFEAA7]" />
            <span>AI 难题分步拆解</span>
          </button>
        </div>

        <button
          onClick={() => onOpenPractice('数学综合与口算')}
          className="bg-[#2D3436] hover:bg-[#1e2324] text-white px-4 py-2 rounded-xl text-xs font-black flex items-center space-x-1 shadow-[2px_2px_0px_#2D3436] transition-all ml-auto cursor-pointer"
        >
          <span>做几道数学题</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#D1FAE5]" />
        </button>
      </div>

      {/* SUBTAB 1: 核心公式与定理 */}
      {activeSubTab === 'formulas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {formulas.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[28px] border-4 border-[#10B981] p-6 shadow-[6px_6px_0px_#10B981] hover:shadow-[8px_8px_0px_#10B981] transition-all space-y-4"
            >
              <div className="flex items-center justify-between border-b-2 border-[#D1FAE5] pb-3">
                <span className="text-xs bg-[#D1FAE5] text-[#065F46] font-black px-3 py-1 rounded-xl border border-[#10B981]">
                  {item.category}
                </span>
                <h3 className="text-base font-black text-[#2D3436]">{item.name}</h3>
              </div>

              {/* Big Formula Box */}
              <div className="bg-[#0984E3] text-white p-4 rounded-2xl text-center border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436]">
                <p className="text-xl sm:text-2xl font-black tracking-wider font-mono">{item.formula}</p>
              </div>

              <div className="space-y-2 text-xs font-medium">
                <div className="bg-[#D1FAE5]/60 p-3.5 rounded-2xl border border-[#10B981]/40">
                  <span className="font-black text-[#065F46]">【概念与原理】</span>
                  <p className="text-[#065F46] mt-1 leading-relaxed font-bold">{item.explanation}</p>
                </div>
                <div className="bg-[#F8F9FA] p-3.5 rounded-2xl border border-slate-200">
                  <span className="font-black text-[#2D3436]">【生活应用举例】</span>
                  <p className="text-[#636E72] mt-1 leading-relaxed font-bold">{item.example}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBTAB 2: 口算速算挑战 */}
      {activeSubTab === 'speedMath' && (
        <div className="bg-white p-6 sm:p-8 rounded-[32px] border-4 border-[#2D3436] shadow-[8px_8px_0px_#2D3436] max-w-2xl mx-auto space-y-6 text-center">
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-[#2D3436] flex items-center justify-center gap-2">
              <Zap className="w-6 h-6 text-[#FF7675] fill-[#FF7675]" />
              小学速算口算大闯关
            </h3>
            <p className="text-xs font-bold text-[#636E72]">
              对应当前年级算术难度，提升计算速度与反应能力！
            </p>
          </div>

          {!speedQuestion ? (
            <div className="py-8 space-y-4">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-[#E1F5FE] text-[#0288D1] border-2 border-[#81D4FA] flex items-center justify-center text-3xl font-black shadow-[3px_3px_0px_#81D4FA]">
                🧮
              </div>
              <p className="text-sm text-[#2D3436] font-bold">
                点击下方按钮开启口算训练！
              </p>
              <button
                onClick={handleStartSpeedMath}
                className="bg-[#0984E3] hover:bg-[#076bb8] text-white text-sm font-black px-6 py-3 rounded-2xl border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] transition-all cursor-pointer active:translate-y-0.5 active:shadow-[1px_1px_0px_#2D3436]"
              >
                开始无限速算模式 🚀
              </button>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Score Bar */}
              <div className="flex items-center justify-around bg-blue-50 p-3 rounded-xl border border-blue-200 text-xs font-bold">
                <span className="text-blue-900">当前得分：<strong className="text-base text-blue-600">{speedScore}</strong></span>
                <span className="text-amber-800">连对纪录：<strong className="text-base text-amber-600">{speedStreak} 🔥</strong></span>
              </div>

              {/* Math Problem Card */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 rounded-3xl shadow-md space-y-2">
                <p className="text-xs text-blue-200 font-bold uppercase tracking-wider">题目：</p>
                <div className="text-4xl sm:text-5xl font-black tracking-widest font-mono">
                  {speedQuestion.num1} {speedQuestion.op} {speedQuestion.num2} = ?
                </div>
              </div>

              {/* Answer Input */}
              <form onSubmit={handleSubmitSpeedAns} className="flex items-center space-x-3 max-w-sm mx-auto">
                <input
                  type="number"
                  step="any"
                  autoFocus
                  placeholder="输入答案..."
                  value={userSpeedAns}
                  onChange={(e) => setUserSpeedAns(e.target.value)}
                  className="w-full text-center text-xl font-bold border-2 border-blue-400 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
                />
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl text-sm shrink-0 shadow-xs cursor-pointer"
                >
                  确定
                </button>
              </form>

              {speedMsg && (
                <p className="text-xs font-bold text-slate-800 animate-pulse bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                  {speedMsg}
                </p>
              )}

              <button
                onClick={generateSpeedProblem}
                className="text-xs text-slate-500 hover:text-slate-800 underline"
              >
                跳过此题，换一题
              </button>
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 3: AI 难题分步拆解 */}
      {activeSubTab === 'solver' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <div className="border-b pb-3">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              小智老师 AI 数学难题分步讲解助手
            </h3>
            <p className="text-xs text-slate-500">
              输入遇到了疑问的数学题目或应用题，小智老师会用直观的图形思维为你分步拆解！
            </p>
          </div>

          <div className="space-y-3">
            <textarea
              rows={3}
              placeholder="例如：长方形水池长10米，宽6米，围绕水池走一圈是多少米？"
              value={mathQuestionInput}
              onChange={(e) => setMathQuestionInput(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            />

            <button
              onClick={handleSolveMathProblem}
              disabled={isSolving || !mathQuestionInput.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl flex items-center justify-center space-x-2 shadow-xs transition-all disabled:opacity-50 cursor-pointer"
            >
              {isSolving ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>小智老师正在一步步为你拆解解题思路...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>生成分步解答</span>
                </>
              )}
            </button>
          </div>

          {solveError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 font-semibold">
              {solveError}
            </div>
          )}

          {/* AI Explanation Output */}
          {solveResult && (
            <div className="bg-gradient-to-br from-blue-50 via-indigo-50/40 to-blue-50 p-5 rounded-2xl border-2 border-blue-300 space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between border-b border-blue-200 pb-2">
                <span className="text-xs bg-blue-600 text-white font-bold px-3 py-1 rounded-lg">
                  核心考点：{solveResult.keyPoint}
                </span>
                <span className="text-xs text-blue-900 font-bold">最终答案：{solveResult.finalAnswer}</span>
              </div>

              {/* Steps */}
              <div className="space-y-2">
                {solveResult.steps?.map((step: any, idx: number) => (
                  <div key={idx} className="bg-white p-3.5 rounded-xl border border-blue-200 text-xs space-y-1">
                    <p className="font-bold text-blue-900 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs">
                        {step.stepNumber}
                      </span>
                      {step.title}
                    </p>
                    <p className="text-slate-700 leading-relaxed pl-6">{step.detail}</p>
                  </div>
                ))}
              </div>

              {/* Teacher Tip */}
              {solveResult.teacherTips && (
                <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200 text-xs text-amber-900 space-y-1">
                  <p className="font-bold flex items-center gap-1">
                    <Lightbulb className="w-4 h-4 text-amber-600" />
                    做题小锦囊与易错提醒：
                  </p>
                  <p className="leading-relaxed pl-5">{solveResult.teacherTips}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
