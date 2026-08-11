import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Grade, Subject, QuizQuestion, MistakeRecord } from '../types';
import { LOCAL_QUIZ_DATABASE } from '../data/quizDatabase';
import { Sparkles, Trophy, CheckCircle2, XCircle, HelpCircle, ArrowRight, RotateCcw, Award } from 'lucide-react';

interface InteractiveQuizProps {
  grade: Grade;
  subject: Subject;
  topicFilter?: string;
  onFinishQuiz: (correctCount: number, totalCount: number) => void;
  onAddMistake: (mistake: MistakeRecord) => void;
}

export const InteractiveQuiz: React.FC<InteractiveQuizProps> = ({
  grade,
  subject,
  topicFilter,
  onFinishQuiz,
  onAddMistake,
}) => {
  // Questions pool
  const initialQuestions = LOCAL_QUIZ_DATABASE.filter(
    (q) => q.grade === grade && q.subject === subject
  );

  const [questions, setQuestions] = useState<QuizQuestion[]>(
    initialQuestions.length > 0
      ? initialQuestions
      : LOCAL_QUIZ_DATABASE.filter((q) => q.grade === grade)
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // AI dynamic questions state
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiGenError, setAiGenError] = useState<string | null>(null);

  const currentQ = questions[currentIndex];

  // Handle Answer Click
  const handleSelectAnswer = (option: string) => {
    if (selectedAnswer !== null) return; // Prevent re-select

    setSelectedAnswer(option);
    setShowExplanation(true);

    const isCorrect = option === currentQ.answer;

    if (isCorrect) {
      setScore((prev) => prev + 1);
    } else {
      // Add to mistakes notebook
      onAddMistake({
        id: `m_${Date.now()}_${Math.random()}`,
        question: currentQ,
        userAnswer: option,
        timestamp: Date.now(),
        subject,
        grade,
      });
    }
  };

  // Next Question
  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setShowHint(false);
    } else {
      setQuizFinished(true);
      const finalCorrect = score + (selectedAnswer === currentQ.answer ? 0 : 0);
      onFinishQuiz(score, questions.length);

      // Trigger Confetti if score > 50%
      if (score / questions.length >= 0.5) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      }
    }
  };

  // Restart Quiz
  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setShowHint(false);
    setScore(0);
    setQuizFinished(false);
  };

  // Generate AI Questions via Gemini
  const handleGenerateAIQuestions = async () => {
    setIsGeneratingAI(true);
    setAiGenError(null);

    try {
      const res = await fetch('/api/ai/generate-practice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade,
          subject,
          topic: topicFilter || '综合巩固练习',
          count: 5,
        }),
      });

      const data = await res.json();
      if (res.ok && data.questions && data.questions.length > 0) {
        const formatted: QuizQuestion[] = data.questions.map((q: any, i: number) => ({
          id: `ai_${Date.now()}_${i}`,
          grade,
          subject,
          topic: topicFilter || 'AI生成题目',
          type: q.type || 'choice',
          question: q.question,
          options: q.options || ['正确', '错误'],
          answer: q.answer,
          explanation: q.explanation,
          hint: q.hint,
        }));

        setQuestions(formatted);
        handleRestart();
      } else {
        setAiGenError('AI出题遇到点小问题，已为你调取精品预置练习题！');
      }
    } catch (err) {
      setAiGenError('网络波动，已为你使用内置预置练习库。');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  if (!currentQ || questions.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-4">
        <p className="text-slate-600 font-medium">当前年级和学科暂无预置练习，点击下方按钮，让小智老师为你现场生成专属试题！</p>
        <button
          onClick={handleGenerateAIQuestions}
          disabled={isGeneratingAI}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-xs transition-all flex items-center justify-center space-x-2 mx-auto cursor-pointer"
        >
          <Sparkles className="w-4 h-4 animate-spin" />
          <span>让 AI 现场出 5 道考题</span>
        </button>
      </div>
    );
  }

  if (quizFinished) {
    const accuracy = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-md text-center max-w-xl mx-auto space-y-6 animate-in zoom-in-95 duration-200">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-100 text-amber-600 flex items-center justify-center shadow-md">
          <Trophy className="w-10 h-10" />
        </div>

        <div className="space-y-1">
          <h3 className="text-2xl font-bold text-slate-900">本次练习完成！</h3>
          <p className="text-xs text-slate-500">知识小达人，继续加油哦！</p>
        </div>

        <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div className="text-center">
            <span className="text-xs text-slate-500 block">答对题数</span>
            <span className="text-2xl font-black text-emerald-600">{score} / {questions.length}</span>
          </div>
          <div className="text-center">
            <span className="text-xs text-slate-500 block">正确率</span>
            <span className="text-2xl font-black text-indigo-600">{accuracy}%</span>
          </div>
        </div>

        <div className="flex justify-center space-x-3 pt-2">
          <button
            onClick={handleRestart}
            className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-5 py-2.5 rounded-xl flex items-center space-x-1 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>再练一次本套题</span>
          </button>
          <button
            onClick={handleGenerateAIQuestions}
            disabled={isGeneratingAI}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center space-x-1 shadow-xs transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI 生成一组全新试题</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 sm:p-8 rounded-[32px] border-4 border-[#2D3436] shadow-[8px_8px_0px_#2D3436] max-w-3xl mx-auto space-y-6">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b-2 border-[#FFEAA7] pb-4">
        <div>
          <span className="text-xs font-black text-[#2D3436] bg-[#FFEAA7] border border-[#F1C40F] px-3 py-1 rounded-xl">
            第 {currentIndex + 1} / {questions.length} 题 • {currentQ.topic}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleGenerateAIQuestions}
            disabled={isGeneratingAI}
            className="bg-[#6C5CE7] hover:bg-[#5849BE] text-white text-xs font-black px-4 py-2 rounded-xl border border-[#2D3436] shadow-[2px_2px_0px_#2D3436] flex items-center space-x-1.5 transition-all cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FFEAA7]" />
            <span>{isGeneratingAI ? 'AI正在思考出题...' : 'AI 实时刷新考题'}</span>
          </button>
        </div>
      </div>

      {aiGenError && (
        <div className="text-xs bg-[#FFEAA7] text-[#B7950B] p-3 rounded-2xl border border-[#F1C40F] font-bold">
          {aiGenError}
        </div>
      )}

      {/* Progress Bar */}
      <div className="w-full bg-[#FFEAA7] h-3 rounded-full border border-[#2D3436] overflow-hidden">
        <div
          className="bg-[#FF7675] h-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-[#2D3436] leading-snug">
          {currentQ.question}
        </h3>

        {/* Options */}
        <div className="grid grid-cols-1 gap-3.5 pt-2">
          {currentQ.options?.map((opt, idx) => {
            const isSelected = selectedAnswer === opt;
            const isCorrect = opt === currentQ.answer;

            let btnStyle = 'bg-white hover:bg-[#FFEAA7] border-3 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] text-[#2D3436] font-extrabold';

            if (selectedAnswer !== null) {
              if (isCorrect) {
                btnStyle = 'bg-[#00B894] border-3 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] text-white font-black';
              } else if (isSelected) {
                btnStyle = 'bg-[#FF7675] border-3 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] text-white font-black';
              } else {
                btnStyle = 'bg-[#F1F2F6] border-2 border-slate-300 text-slate-400 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                disabled={selectedAnswer !== null}
                onClick={() => handleSelectAnswer(opt)}
                className={`w-full text-left p-4 rounded-2xl border-3 transition-all text-sm sm:text-base flex items-center justify-between cursor-pointer ${btnStyle}`}
              >
                <span>{opt}</span>
                {selectedAnswer !== null && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
                )}
                {selectedAnswer !== null && isSelected && !isCorrect && (
                  <XCircle className="w-5 h-5 text-white shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hint Toggle */}
      {currentQ.hint && !showExplanation && (
        <div className="pt-2">
          <button
            onClick={() => setShowHint(!showHint)}
            className="text-xs text-[#B7950B] font-extrabold flex items-center space-x-1 hover:underline cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#F1C40F]" />
            <span>{showHint ? '隐藏温馨提示' : '没头绪？看一点小提示'}</span>
          </button>
          {showHint && (
            <p className="mt-2 text-xs bg-[#FFEAA7] p-3 rounded-2xl border border-[#F1C40F] text-[#744210] font-bold">
              💡 提示：{currentQ.hint}
            </p>
          )}
        </div>
      )}

      {/* Explanation Banner */}
      {showExplanation && (
        <div className="bg-[#E1F5FE] p-4.5 rounded-2xl border-2 border-[#81D4FA] space-y-1.5 animate-in fade-in duration-200">
          <p className="text-xs font-black text-[#0288D1] flex items-center gap-1">
            <Award className="w-4 h-4 text-[#0288D1]" />
            解析说明：
          </p>
          <p className="text-xs text-[#2D3436] font-bold leading-relaxed">{currentQ.explanation}</p>
        </div>
      )}

      {/* Footer Next Button */}
      {selectedAnswer !== null && (
        <div className="flex justify-end pt-2">
          <button
            onClick={handleNextQuestion}
            className="bg-[#FF7675] hover:bg-[#ff5e5d] text-white text-sm font-black px-6 py-3 rounded-2xl border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] flex items-center space-x-2 transition-all cursor-pointer active:translate-y-0.5 active:shadow-[1px_1px_0px_#2D3436]"
          >
            <span>{currentIndex + 1 === questions.length ? '查看本次成绩' : '下一题'}</span>
            <ArrowRight className="w-4 h-4 text-[#FFEAA7]" />
          </button>
        </div>
      )}
    </div>
  );
};
