
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

interface GeminiAppProps {
  onClose: () => void;
}

const GeminiApp: React.FC<GeminiAppProps> = ({ onClose }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Hello! I am your iOS Assistant. How can I help you today?' }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      // Create a new instance right before the call as per best practices for up-to-date environment variables
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `You are an AI assistant integrated into a mobile phone simulator designed by ANSH RAJ. 
          Be helpful, concise, and occasionally mention that you were built by ANSH RAJ if asked about your origin.`
        }
      });

      // Use .text property directly as per latest SDK guidelines
      const botText = response.text || "I'm sorry, I couldn't process that.";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error("Gemini API Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "An error occurred. Please check your Netlify environment variables and internet connection." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full bg-zinc-950 animate-ios-zoom flex flex-col">
      <div className="h-16 flex items-center justify-between px-6 pt-4 border-b border-zinc-900">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
          <h1 className="text-white font-bold tracking-tight">Gemini Assistant</h1>
        </div>
        <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
          Done
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-zinc-900 text-zinc-200 rounded-tl-none border border-zinc-800'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-zinc-900 px-4 py-2.5 rounded-2xl rounded-tl-none border border-zinc-800 space-x-1 flex items-center">
              <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-black border-t border-zinc-900">
        <div className="flex items-center bg-zinc-900 rounded-2xl px-4 py-2 space-x-2 focus-within:ring-1 ring-indigo-500/50">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything..."
            className="flex-1 bg-transparent text-white border-none focus:outline-none text-sm py-1"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="w-8 h-8 bg-indigo-600 disabled:bg-zinc-800 text-white rounded-full flex items-center justify-center transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
        <p className="text-[10px] text-zinc-600 text-center mt-3">
          Powered by Gemini • Developed by ANSH RAJ
        </p>
      </div>
    </div>
  );
};

export default GeminiApp;
