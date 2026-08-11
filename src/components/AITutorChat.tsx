import React, { useState, useRef, useEffect } from 'react';
import { Grade, Subject, ChatMessage } from '../types';
import { Bot, Send, Sparkles, User, Heart, MessageCircle } from 'lucide-react';

interface AITutorChatProps {
  grade: Grade;
  subject: Subject;
}

export const AITutorChat: React.FC<AITutorChatProps> = ({ grade, subject }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'tutor',
      text: `👋 你好呀，小朋友！我是你的 AI 智学辅导老师“小智老师”！\n我精通小学一至六年级的语文、数学和英语。不管是有不会做的题目、想听古诗背诵口诀，还是写作文需要思路，都可以随时问我哦！`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    '📖 如何轻松快速背诵古诗？',
    '🧮 教教我快速求长方形周长的诀窍',
    '🔤 英语一般过去式要怎么记？',
    '✍️ 描写小动物作文怎么写得生动？',
    '💡 小学数学解方程有什么好方法？',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const msgText = (textToSend || input).trim();
    if (!msgText || loading) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: msgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const history = messages.slice(-6).map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        content: m.text,
      }));

      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msgText,
          grade,
          subject,
          history,
        }),
      });

      const data = await res.json();

      const tutorReply: ChatMessage = {
        id: `t_${Date.now()}`,
        sender: 'tutor',
        text: data.reply || '小智老师刚才走神了，请再问我一次吧！',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, tutorReply]);
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: `err_${Date.now()}`,
        sender: 'tutor',
        text: '小智老师网络好像打了个瞌睡，请检查网络连接或稍后再试一次哦！',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-[32px] border-4 border-[#2D3436] shadow-[8px_8px_0px_#2D3436] flex flex-col h-[650px] max-w-4xl mx-auto overflow-hidden">
      {/* Header */}
      <div className="bg-[#FFEAA7] text-[#2D3436] p-4 border-b-4 border-[#2D3436] flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-white border-2 border-[#2D3436] flex items-center justify-center shadow-[2px_2px_0px_#2D3436]">
            <Bot className="w-6 h-6 text-[#FF7675]" />
          </div>
          <div>
            <h3 className="font-black text-base flex items-center gap-1.5 text-[#2D3436]">
              小智老师 (AI 智能小导学)
              <span className="text-xs font-black bg-[#FF7675] text-white px-2.5 py-0.5 rounded-xl border border-[#2D3436]">
                小学{grade}专属辅导
              </span>
            </h3>
            <p className="text-xs font-bold text-[#636E72]">随时为你答疑解惑、点拨思维、讲解重难点</p>
          </div>
        </div>
        <Heart className="w-5 h-5 text-[#FF7675] fill-[#FF7675] hidden sm:block" />
      </div>

      {/* Messages Area */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-[#FDFCF0]">
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <div
              key={m.id}
              className={`flex items-start space-x-2 sm:space-x-3 ${
                isUser ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 text-white font-black text-sm border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] ${
                  isUser ? 'bg-[#0984E3]' : 'bg-[#6C5CE7]'
                }`}
              >
                {isUser ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-[#FFEAA7]" />}
              </div>

              <div
                className={`max-w-[82%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm space-y-1 border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] leading-relaxed ${
                  isUser
                    ? 'bg-[#FF7675] text-white rounded-tr-none font-extrabold'
                    : 'bg-white text-[#2D3436] rounded-tl-none font-bold'
                }`}
              >
                <div className="whitespace-pre-wrap">{m.text}</div>
                <div
                  className={`text-[10px] text-right font-mono font-bold ${
                    isUser ? 'text-white/80' : 'text-[#636E72]'
                  }`}
                >
                  {m.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center space-x-2 text-xs text-[#2D3436] bg-[#FFEAA7] p-3 rounded-2xl w-fit border-2 border-[#2D3436] font-bold shadow-[2px_2px_0px_#2D3436]">
            <Sparkles className="w-4 h-4 text-[#FF7675] animate-spin" />
            <span>小智老师正在思考并整理最通俗易懂的回答...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Bar */}
      <div className="p-3 bg-white border-t-2 border-[#2D3436] flex items-center space-x-2 overflow-x-auto no-scrollbar">
        <span className="text-xs font-black text-[#2D3436] shrink-0 flex items-center gap-1">
          <MessageCircle className="w-3.5 h-3.5 text-[#6C5CE7]" />
          快捷发问：
        </span>
        {quickPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p)}
            className="text-xs bg-[#FFEAA7] hover:bg-[#F1C40F] text-[#2D3436] border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] px-3.5 py-1.5 rounded-xl shrink-0 transition-all font-extrabold cursor-pointer active:translate-y-0.5"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white border-t-2 border-[#2D3436]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            placeholder="问问小智老师：这道题怎么做？古诗怎么背？..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 text-sm border-3 border-[#2D3436] rounded-2xl px-4 py-2.5 font-bold focus:outline-none focus:bg-[#FFEAA7]/20"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-[#6C5CE7] hover:bg-[#5849BE] text-white font-black px-5 py-2.5 rounded-2xl text-xs sm:text-sm flex items-center space-x-1.5 border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] transition-all disabled:opacity-50 cursor-pointer active:translate-y-0.5"
          >
            <span>发送</span>
            <Send className="w-4 h-4 text-[#FFEAA7]" />
          </button>
        </form>
      </div>
    </div>
  );
};
