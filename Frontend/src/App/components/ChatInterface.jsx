import React, { useState, useRef, useEffect } from 'react';
import { Send, PlusCircle, MessageSquare } from 'lucide-react';
import UserMessage from './UserMessage';
import ArenaResponse from './ArenaResponse';

export default function ChatInterface({ messages, onSendMessage, history, onNewChat }) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex h-screen bg-[#fafafa] font-['Inter',sans-serif] text-slate-800">
      
      {/* Sidebar - Chat History */}
      <aside className="w-64 bg-slate-50 border-r border-slate-200 flex flex-col hidden md:flex shrink-0">
        <div className="p-6">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-indigo-500 text-white flex items-center justify-center text-sm font-bold shadow-sm shadow-indigo-200">A</span>
            AI Arena
          </h1>
        </div>
        <div className="px-4 pb-4">
          <button 
            onClick={onNewChat}
            className="w-full flex items-center justify-center gap-2 bg-white text-indigo-600 hover:bg-indigo-50 py-2.5 px-4 rounded-xl font-semibold transition-all border border-indigo-100 shadow-sm cursor-pointer"
          >
            <PlusCircle size={18} />
            New Match
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-2">
          <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-2">History</h2>
          <div className="space-y-1">
            {history.map((item, index) => (
              <button key={index} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-left text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-xl transition-colors cursor-pointer group">
                <MessageSquare size={16} className="text-slate-400 group-hover:text-indigo-400 transition-colors" />
                <span className="truncate">{item.title}</span>
              </button>
            ))}
            {history.length === 0 && (
              <div className="px-2 text-sm text-slate-400">No recent matches</div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden h-full">
        <div className="flex-1 overflow-y-auto w-full relative">
          
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center max-w-2xl mx-auto space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-3xl font-bold shadow-xl shadow-indigo-200/50">
                A
              </div>
              <h2 className="text-3xl font-semibold text-slate-800 tracking-tight">Enter the Arena</h2>
              <p className="text-slate-500 text-lg leading-relaxed max-w-xl">
                Describe your problem below. Two AI models will compete to provide the best solution, evaluated by an impartial judge.
              </p>
            </div>
          ) : (
            <div className="py-8 max-w-5xl mx-auto w-full">
              {messages.map((msg) => (
                <div key={msg.id}>
                  <UserMessage text={msg.problem} />
                  <ArenaResponse 
                    solution1={msg.solution_1} 
                    solution2={msg.solution_2} 
                    judgeData={msg.judge} 
                  />
                </div>
              ))}
              <div ref={messagesEndRef} className="h-4" />
            </div>
          )}

        </div>

        {/* Sticky Input Form */}
        <div className="bg-gradient-to-t from-[#fafafa] via-[#fafafa] to-transparent pt-6 pb-6 px-4 shrink-0">
          <div className="max-w-4xl mx-auto relative">
            <form onSubmit={handleSubmit} className="relative flex items-end shadow-md border border-slate-200/80 rounded-2xl bg-white overflow-hidden focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your coding problem..."
                className="w-full max-h-48 min-h-[60px] py-4 pl-6 pr-14 bg-transparent outline-none resize-none text-slate-700 placeholder-slate-400 text-[15px]"
                rows="1"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="absolute right-3 bottom-3 p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl disabled:opacity-50 disabled:bg-slate-300 disabled:text-slate-500 transition-all cursor-pointer"
              >
                <Send size={18} className={input.trim() ? "translate-x-0.5 -translate-y-0.5" : ""} />
              </button>
            </form>
          
          </div>
        </div>
      </main>

    </div>
  );
}
