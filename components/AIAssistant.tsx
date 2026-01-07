
import React, { useState, useRef, useEffect } from 'react';
import { getGameRecommendation } from '../services/geminiService';
import { Message } from '../types';

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Welcome to Neon Nexus! I am your AI Gaming Guide. What kind of games are you into today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const response = await getGameRecommendation(userMsg);
    setMessages(prev => [...prev, { role: 'model', text: response || '' }]);
    setIsTyping(false);
  };

  return (
    <div className="w-full max-w-lg mx-auto glass rounded-xl overflow-hidden border border-nexus-cyan/20 flex flex-col h-[500px]">
      <div className="bg-nexus-cyan/10 p-4 border-b border-nexus-cyan/20 flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-nexus-cyan animate-pulse shadow-[0_0_8px_#00f3ff]"></div>
        <h3 className="font-orbitron text-sm font-bold text-nexus-cyan tracking-widest">NEXUS AI GUIDE</h3>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-lg font-rajdhani text-sm ${
              msg.role === 'user' 
                ? 'bg-nexus-purple/20 border border-nexus-purple/30 text-white rounded-br-none' 
                : 'bg-nexus-dark border border-white/10 text-gray-300 rounded-bl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-nexus-dark p-3 rounded-lg border border-white/10 text-nexus-cyan animate-pulse text-xs uppercase tracking-widest font-bold">
              AI thinking...
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-nexus-dark/50 border-t border-white/5 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask for recommendations..."
          className="flex-1 bg-nexus-dark border border-white/10 rounded px-3 py-2 text-sm font-rajdhani focus:outline-none focus:border-nexus-cyan/50 transition-all"
        />
        <button
          onClick={handleSend}
          className="bg-nexus-cyan text-nexus-dark px-4 py-2 rounded font-bold transition-transform hover:scale-105"
        >
          <i className="fa-solid fa-paper-plane"></i>
        </button>
      </div>
    </div>
  );
};

export default AIAssistant;
