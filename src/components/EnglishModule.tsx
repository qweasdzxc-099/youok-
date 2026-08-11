import React, { useState } from 'react';
import { Grade } from '../types';
import { ENGLISH_VOCAB, ENGLISH_DIALOGUES } from '../data/curriculumData';
import { Volume2, Languages, Sparkles, MessageSquare, ArrowRight, Play, Check } from 'lucide-react';

interface EnglishModuleProps {
  grade: Grade;
  onOpenPractice: (topic?: string) => void;
}

export const EnglishModule: React.FC<EnglishModuleProps> = ({ grade, onOpenPractice }) => {
  const [activeSubTab, setActiveSubTab] = useState<'vocab' | 'dialogue'>('vocab');
  const [playingDialogueIdx, setPlayingDialogueIdx] = useState<number | null>(null);

  const vocabList = ENGLISH_VOCAB[grade] || ENGLISH_VOCAB.G1;
  const dialogueList = ENGLISH_DIALOGUES[grade] || ENGLISH_DIALOGUES.G1;

  // Speak English text
  const handleSpeakEn = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Play full dialogue
  const handlePlayDialogue = (lines: { textEn: string }[], dialogueId: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    lines.forEach((line, index) => {
      const utterance = new SpeechSynthesisUtterance(line.textEn);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      if (index === 0) {
        utterance.onstart = () => setPlayingDialogueIdx(0);
      }
      utterance.onend = () => {
        if (index === lines.length - 1) {
          setPlayingDialogueIdx(null);
        } else {
          setPlayingDialogueIdx(index + 1);
        }
      };
      window.speechSynthesis.speak(utterance);
    });
  };

  return (
    <div className="space-y-6">
      {/* Subtabs */}
      <div className="flex items-center justify-between bg-[#E8F8F5] p-2 rounded-2xl border-4 border-[#55E6C1] shadow-[4px_4px_0px_#55E6C1] flex-wrap gap-2">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveSubTab('vocab')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeSubTab === 'vocab'
                ? 'bg-[#00B894] text-white border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]'
                : 'text-[#006241] hover:bg-white/80'
            }`}
          >
            <Languages className="w-4 h-4" />
            <span>核心词汇卡片 ({vocabList.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('dialogue')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
              activeSubTab === 'dialogue'
                ? 'bg-[#00B894] text-white border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]'
                : 'text-[#006241] hover:bg-white/80'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>日常对话与朗读 ({dialogueList.length})</span>
          </button>
        </div>

        <button
          onClick={() => onOpenPractice('英语词汇与语法')}
          className="bg-[#2D3436] hover:bg-[#1e2324] text-white px-4 py-2 rounded-xl text-xs font-black flex items-center space-x-1 shadow-[2px_2px_0px_#2D3436] transition-all ml-auto cursor-pointer"
        >
          <span>做几道英语题</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#55E6C1]" />
        </button>
      </div>

      {/* SUBTAB 1: 核心词汇卡片 */}
      {activeSubTab === 'vocab' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vocabList.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] border-4 border-[#00B894] p-6 shadow-[6px_6px_0px_#00B894] hover:shadow-[8px_8px_0px_#00B894] transition-all space-y-3 relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#E8F8F5] pb-3 mb-3">
                  <span className="text-xs bg-[#E8F8F5] text-[#006241] font-black px-3 py-1 rounded-xl border border-[#55E6C1]">
                    {item.category}
                  </span>
                  <button
                    onClick={() => handleSpeakEn(item.word)}
                    className="px-3 py-1.5 rounded-xl bg-[#FFEAA7] text-[#B7950B] hover:bg-[#F1C40F] hover:text-white border border-[#F1C40F] transition-all flex items-center space-x-1 cursor-pointer font-bold"
                    title="朗读单词"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span className="text-xs font-black">发音</span>
                  </button>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-[#2D3436] tracking-wide">{item.word}</h3>
                  <div className="flex items-center space-x-2 text-xs text-[#636E72]">
                    <span className="font-mono text-[#00B894] font-black bg-[#E8F8F5] px-2 py-0.5 rounded-md border border-[#55E6C1]">
                      {item.phonetic}
                    </span>
                    <span className="italic text-[#636E72] font-bold">{item.partOfSpeech}</span>
                    <span className="font-black text-[#2D3436]">{item.translation}</span>
                  </div>
                </div>

                {/* Examples */}
                <div className="mt-4 bg-[#E8F8F5] p-3.5 rounded-2xl border border-[#55E6C1] text-xs space-y-1">
                  <p className="font-black text-[#2D3436] flex items-center justify-between">
                    <span>【例句】</span>
                    <button
                      onClick={() => handleSpeakEn(item.exampleEn)}
                      className="text-[#00B894] hover:text-[#006241] underline font-bold cursor-pointer"
                    >
                      朗读例句
                    </button>
                  </p>
                  <p className="text-[#006241] font-bold">{item.exampleEn}</p>
                  <p className="text-[#636E72] font-semibold">{item.exampleCn}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBTAB 2: 日常对话与朗读 */}
      {activeSubTab === 'dialogue' && (
        <div className="space-y-6">
          {dialogueList.map((dialogue) => (
            <div
              key={dialogue.id}
              className="bg-white rounded-2xl border border-emerald-200 p-6 shadow-xs space-y-4"
            >
              <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
                <div>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-md mb-1 inline-block">
                    主题：{dialogue.topic}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{dialogue.title}</h3>
                </div>

                <button
                  onClick={() => handlePlayDialogue(dialogue.dialogue, dialogue.id)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>自动轮流朗读整段对话</span>
                </button>
              </div>

              {/* Dialogue lines */}
              <div className="space-y-3">
                {dialogue.dialogue.map((line, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border transition-all text-xs space-y-1 ${
                      playingDialogueIdx === idx
                        ? 'bg-emerald-100 border-emerald-400 ring-2 ring-emerald-400/40'
                        : 'bg-slate-50 border-slate-200/80 hover:bg-emerald-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-800 text-sm">{line.speaker}:</span>
                      <button
                        onClick={() => handleSpeakEn(line.textEn)}
                        className="p-1 rounded-md text-slate-500 hover:text-emerald-700 hover:bg-emerald-100 transition-all"
                        title="点击单独朗读本句"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-slate-900 font-bold text-sm leading-relaxed">{line.textEn}</p>
                    <p className="text-slate-600">{line.textCn}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
