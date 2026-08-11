import React, { useState } from 'react';
import { MistakeRecord } from '../types';
import { Bookmark, Trash2, CheckCircle2, RotateCcw, AlertCircle } from 'lucide-react';

interface MistakesNotebookProps {
  mistakes: MistakeRecord[];
  onRemoveMistake: (id: string) => void;
  onClearAll: () => void;
}

export const MistakesNotebook: React.FC<MistakesNotebookProps> = ({
  mistakes,
  onRemoveMistake,
  onClearAll,
}) => {
  const [retryId, setRetryId] = useState<string | null>(null);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [retryResult, setRetryResult] = useState<boolean | null>(null);

  const handleRetry = (m: MistakeRecord, opt: string) => {
    setSelectedOpt(opt);
    const isCorrect = opt === m.question.answer;
    setRetryResult(isCorrect);

    if (isCorrect) {
      setTimeout(() => {
        onRemoveMistake(m.id);
        setRetryId(null);
        setSelectedOpt(null);
        setRetryResult(null);
      }, 1200);
    }
  };

  if (mistakes.length === 0) {
    return (
      <div className="bg-white p-12 rounded-[32px] border-4 border-[#2D3436] text-center space-y-4 max-w-lg mx-auto my-6 shadow-[8px_8px_0px_#2D3436]">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FFEAA7] text-[#B7950B] border-2 border-[#F1C40F] flex items-center justify-center text-3xl shadow-[3px_3px_0px_#F1C40F]">
          🎉
        </div>
        <h3 className="text-2xl font-black text-[#2D3436]">错题本清空啦！</h3>
        <p className="text-xs text-[#636E72] font-bold">
          太棒了！目前没有积累的错题。在做题练习中如果答错，错题会自动记录到这里方便你攻克复习哦！
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-[#FFEAA7] p-4 rounded-2xl border-4 border-[#F1C40F] shadow-[4px_4px_0px_#F1C40F]">
        <div className="flex items-center space-x-2">
          <Bookmark className="w-5 h-5 text-[#FF7675]" />
          <h3 className="text-base font-black text-[#2D3436]">
            智学错题攻坚本
            <span className="ml-2 text-xs font-bold text-[#B7950B]">
              (共 {mistakes.length} 道待复习错题)
            </span>
          </h3>
        </div>

        <button
          onClick={onClearAll}
          className="text-xs text-white bg-[#FF7675] hover:bg-[#ff5e5d] font-black flex items-center space-x-1 px-3.5 py-2 rounded-xl border border-[#2D3436] shadow-[2px_2px_0px_#2D3436] transition-all cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5 text-white" />
          <span>清空所有错题</span>
        </button>
      </div>

      <div className="space-y-4">
        {mistakes.map((record) => {
          const isRetrying = retryId === record.id;

          return (
            <div
              key={record.id}
              className="bg-white rounded-[28px] border-4 border-[#FF7675] p-5 shadow-[6px_6px_0px_#FF7675] space-y-3 relative"
            >
              <div className="flex items-center justify-between border-b-2 border-[#FFEAA7] pb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-[#FF7675] text-white font-black px-3 py-1 rounded-xl">
                    {record.subject === 'chinese' ? '语文' : record.subject === 'math' ? '数学' : '英语'}
                  </span>
                  <span className="text-xs font-bold text-[#636E72]">{record.question.topic}</span>
                </div>

                <button
                  onClick={() => onRemoveMistake(record.id)}
                  className="text-[#636E72] hover:text-[#FF7675] text-xs font-black cursor-pointer"
                >
                  删除此记录
                </button>
              </div>

              <h4 className="font-bold text-slate-900 text-sm leading-relaxed">
                {record.question.question}
              </h4>

              <div className="bg-rose-50 p-2.5 rounded-xl border border-rose-100 text-xs text-rose-900 space-y-1">
                <p>上次你的错误答案：<strong className="line-through text-rose-700">{record.userAnswer}</strong></p>
                <p>标准正确答案：<strong className="text-emerald-700">{record.question.answer}</strong></p>
              </div>

              {!isRetrying ? (
                <div className="flex items-center justify-between pt-2">
                  <p className="text-xs text-slate-500">{record.question.explanation}</p>
                  <button
                    onClick={() => {
                      setRetryId(record.id);
                      setSelectedOpt(null);
                      setRetryResult(null);
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center space-x-1 shadow-xs transition-all cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>重做消灭错题</span>
                  </button>
                </div>
              ) : (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <p className="text-xs font-bold text-slate-800">重新作答：</p>
                  <div className="grid grid-cols-1 gap-2">
                    {record.question.options?.map((opt, i) => (
                      <button
                        key={i}
                        disabled={selectedOpt !== null}
                        onClick={() => handleRetry(record, opt)}
                        className={`text-left p-3 rounded-xl border text-xs font-medium transition-all ${
                          selectedOpt === opt
                            ? retryResult
                              ? 'bg-emerald-100 border-emerald-400 text-emerald-900 font-bold'
                              : 'bg-rose-100 border-rose-400 text-rose-900 font-bold'
                            : 'bg-white border-slate-200 hover:bg-indigo-50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {retryResult !== null && (
                    <div className={`p-2.5 rounded-lg text-xs font-bold ${retryResult ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                      {retryResult ? '🎉 太棒了，攻克成功！错题已消除！' : '还不对哦，再看一眼正确答案吧！'}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
