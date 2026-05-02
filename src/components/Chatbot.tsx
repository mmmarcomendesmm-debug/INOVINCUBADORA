import React, { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, Loader2, Info, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { chatWithConsultant } from '../services/gemini';
import { cn } from '../lib/utils';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Olá! Sou o Consultor BarcaBio. Como posso ajudar você hoje com dúvidas sobre nosso superalimento amazônico?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  async function handleSend() {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      // Add the current user message to history
      history.push({ role: 'user', parts: [{ text: userMessage }] });

      const response = await chatWithConsultant(history);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Desculpe, tive um problema técnico. Pode tentar novamente?' }]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-full bg-white/50 backdrop-blur-md rounded-2xl border border-forest/10 overflow-hidden shadow-xl">
      <div className="bg-forest p-4 flex items-center gap-3">
        <div className="bg-gold p-2 rounded-full">
          <Bot className="w-5 h-5 text-forest" />
        </div>
        <div>
          <h3 className="text-sand font-display font-bold leading-tight">Consultor BarcaBio</h3>
          <p className="text-sand/60 text-xs uppercase tracking-widest">Inteligência Artificial</p>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-forest/20"
      >
        {messages.map((m, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={i}
            className={cn(
              "flex gap-3 max-w-[85%]",
              m.role === 'user' ? "ml-auto flex-row-reverse" : ""
            )}
          >
            <div className={cn(
              "p-2 rounded-full h-8 w-8 flex items-center justify-center shrink-0",
              m.role === 'user' ? "bg-rio text-sand" : "bg-acai text-sand"
            )}>
              {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div className={cn(
              "p-3 rounded-2xl text-sm leading-relaxed",
              m.role === 'user' 
                ? "bg-rio text-sand rounded-tr-none" 
                : "bg-white border border-forest/5 text-forest shadow-sm rounded-tl-none"
            )}>
              <div className="prose prose-sm prose-forest max-w-none">
                <ReactMarkdown>
                  {m.text}
                </ReactMarkdown>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
             <div className="bg-acai text-sand p-2 rounded-full h-8 w-8 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-forest/5 p-3 rounded-2xl rounded-tl-none shadow-sm">
              <Loader2 className="w-4 h-4 animate-spin text-acai" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-mint/30 border-t border-forest/5">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Pergunte sobre nutrição, missão..."
            className="flex-1 bg-white px-4 py-2 rounded-xl text-sm border border-forest/10 focus:ring-2 focus:ring-gold outline-none transition-all"
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="bg-gold text-forest p-2 rounded-xl hover:bg-gold/90 transition-colors disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
