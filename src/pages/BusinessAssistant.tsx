/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, User, Send, HelpCircle, AlertCircle, Sparkles, RefreshCw } from 'lucide-react';
import { ApiService } from '../services/api';
import { ChatMessage } from '../types';

export default function BusinessAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Welcome to DropMind AI Consultancy Core! I am your AI Business Assistant, backed by real-time Google search telemetry and e-commerce models. Ask me anything about selecting suppliers, setting advertising CPC limits, scaling TikTok campaigns, or analyzing product demand.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const starterPrompts = [
    'Which dropshipping category has the highest profit margin in 2026?',
    'How should I price a product that costs $15 to manufacture?',
    'What are the main risks of dropshipping baby supplies?',
    'Create an scaling strategy for Facebook Ads'
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: 'msg_' + Math.random().toString(36).substr(2, 9),
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Map entire history for Gemini conversation
      const conversationHistory = [...messages, userMsg].map(m => ({
        role: m.role,
        text: m.text
      }));

      const responseText = await ApiService.askAI(conversationHistory);

      const aiMsg: ChatMessage = {
        id: 'msg_' + Math.random().toString(36).substr(2, 9),
        role: 'model',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      console.error(err);
      const errMsg: ChatMessage = {
        id: 'msg_error',
        role: 'model',
        text: 'Apologies, my consulting processor was interrupted. Please verify your GEMINI_API_KEY settings and try your query again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: 'Consulting terminal restarted. How can I help optimize your dropshipping store today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="space-y-8 flex flex-col h-[calc(100vh-12rem)]">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5 flex justify-between items-center flex-shrink-0">
        <div>
          <h1 className="text-3xl font-sans font-bold text-white flex items-center gap-2.5">
            <Bot className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
            AI Business Assistant
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Interact with our Gemini-powered specialist to plan store strategies and optimize campaigns.
          </p>
        </div>
        <button
          onClick={clearChat}
          className="p-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-xl text-slate-400 hover:text-white cursor-pointer transition-colors"
          title="Reset chat session"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Main Chat Box */}
      <div className="flex-1 bg-slate-900/20 border border-slate-800 rounded-2xl flex flex-col overflow-hidden backdrop-blur-xl relative">
        {/* Chat message list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
          {messages.map((msg) => {
            const isAI = msg.role === 'model';
            return (
              <div
                key={msg.id}
                className={`flex gap-4 max-w-3xl ${isAI ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
              >
                {/* Avatar Icon */}
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 ${
                  isAI ? 'bg-cyan-950 border-cyan-800 text-cyan-400' : 'bg-indigo-950 border-indigo-800 text-indigo-400'
                }`}>
                  {isAI ? <Bot className="w-4.5 h-4.5" /> : <User className="w-4.5 h-4.5" />}
                </div>

                {/* Message Bubble */}
                <div className="space-y-1">
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    isAI
                      ? 'bg-slate-900/60 border border-slate-850 text-slate-200'
                      : 'bg-indigo-600 text-white rounded-tr-none'
                  }`}>
                    {/* Render simple list markdown/spacing on AI response */}
                    {msg.text.split('\n').map((para, pIdx) => {
                      if (para.startsWith('-') || para.startsWith('*')) {
                        return (
                          <ul key={pIdx} className="list-disc pl-5 my-1 font-sans">
                            <li>{para.substring(1).trim()}</li>
                          </ul>
                        );
                      }
                      if (para.startsWith('###')) {
                        return <h4 key={pIdx} className="font-bold text-white mt-3 mb-1 font-sans">{para.replace('###', '').trim()}</h4>;
                      }
                      return <p key={pIdx} className="mb-2 font-sans">{para}</p>;
                    })}
                  </div>
                  <span className={`text-[9px] font-mono text-slate-500 block ${isAI ? 'text-left' : 'text-right'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {/* AI Loader */}
          {loading && (
            <div className="flex gap-4 max-w-3xl mr-auto">
              <div className="w-9 h-9 rounded-xl border bg-cyan-950 border-cyan-800 text-cyan-400 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4.5 h-4.5 animate-spin" />
              </div>
              <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-2xl flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Floating Starter Prompts */}
        {messages.length === 1 && (
          <div className="p-4 border-t border-slate-900 bg-slate-950/40 flex-shrink-0">
            <span className="text-[10px] font-mono uppercase text-slate-500 block mb-3 font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Starter Prompts:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {starterPrompts.map(p => (
                <button
                  key={p}
                  onClick={() => handleSend(p)}
                  className="text-xs text-left bg-slate-900 hover:bg-slate-850 border border-slate-800/80 hover:border-slate-750 text-slate-300 p-2.5 rounded-xl transition-all cursor-pointer truncate"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer Input Bar */}
        <div className="p-4 border-t border-slate-800/60 bg-slate-950/80 flex-shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              placeholder="Ask AI dropshipping consultant..."
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={loading}
              className="flex-1 bg-slate-900 border border-slate-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-colors disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 p-3 rounded-xl shadow-lg shadow-cyan-500/10 cursor-pointer flex items-center justify-center transition-colors disabled:opacity-50"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
