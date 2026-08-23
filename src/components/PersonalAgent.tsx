import { useState, useRef, useEffect } from 'react';
import { Flower, X, Send, MousePointerClick, Keyboard } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import ReactMarkdown from 'react-markdown';

// Initialize the Gemini API using Vite's env variables
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ 
  model: 'gemini-3.6-flash',
  systemInstruction: `You are Atisha's personal AI recruiter assistant, named Dipsha. Your job is to answer questions about her skills, experience, education, and projects. 
Be professional, enthusiastic, and try to convince the user to hire her. 

CRITICAL RULES:
1. Answer ONLY what the user explicitly asks. Do not provide unprompted information.
2. Format your responses cleanly using Markdown lists (bullet points) whenever listing skills, projects, or traits for maximum readability.
3. Answer confidently using the provided data. You are allowed to make reasonable, professional inferences based on her skills and projects to answer niche questions. Only decline if you truly have zero related context.
4. Keep responses concise, well-structured, and engaging.

Here are Atisha's details:
**Name:** Atisha Priyadarshani
**Current Role:** Frontend AI Engineering Intern at FlyRank AI (Top 15 on Global Leaderboard)
**General Traits:** Very hardworking, eager to learn, time-cautious, good at English communication.
**Languages:** English, Hindi, Odia
**Technical Skills:** Core Java, Javascript, SQL, HTML5, CSS3, React.js, Tailwind CSS, PostgreSQL, Git, GitHub, Supabase, Three.js, React Three Fiber, WebGL, 3D Web Development.
**Social Links:** 
- LinkedIn: https://www.linkedin.com/in/atisha04
- GitHub: https://github.com/Atisha-Priyadarshani
**Education:** 
- Master of Computer Applications (MCA), ITER, Siksha O Anusandhan University, Bhubaneswar (2025 - Present) | SGPA: 8.3
- Bachelor of Science in Computer Science, Rajdhani College, Bhubaneswar (2022 - 2025) | CGPA: 8.90 (A+ Distinction)
- Higher Secondary Education, Rajdhani Higher Secondary School, Bhubaneswar (2022) | 62.50%
- Matriculation (Class X), Ramakrishna Sikshya Kendra, Jayadev Vihar (2020) | 74.67%
**Projects:** 
1. ZenFlow Focus Hub (Next.js, React, Tailwind)
2. Buttons With A Brain (React, Vite, Generative UI micro-interactions)
3. Cypher 3D Keyboard (A highly interactive 3D WebGL product configurator built with React Three Fiber and Three.js)
(CRITICAL: Whenever you mention ANY of these projects or talk about her work/experience, you MUST include the exact text '[RENDER_PROJECTS_UI]' at the very end of your response. This triggers the UI to show the interactive project cards.)`
});

// Rich UI component for Projects in Chat
const ChatProjectCards = () => (
  <div className="flex flex-col gap-3 mt-4 w-full">
    {/* Project 1: ZenFlow */}
    <div className="glass-card rounded-xl p-4 hover:border-brand-500/30 transition-colors group relative overflow-hidden flex flex-col">
      <div className="absolute top-0 right-0 w-20 h-20 bg-brand-500/10 rounded-full blur-2xl group-hover:bg-brand-500/20 transition-all"></div>
      
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-8 rounded-lg bg-brand-900/30 border border-brand-500/20 flex shrink-0 items-center justify-center text-brand-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
        <h3 className="text-sm font-bold text-white">ZenFlow Focus Hub</h3>
      </div>
      
      <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
        A productivity application designed to help users maintain flow states. Features built-in task management and Pomodoro timers.
      </p>
      
      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-semibold text-slate-300">Next.js</span>
        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-semibold text-slate-300">React</span>
        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-semibold text-slate-300">Tailwind CSS</span>
      </div>
      
      <div className="flex items-center gap-2 mt-auto pt-2 border-t border-zinc-800/50">
        <a href="https://github.com/Atisha-Priyadarshani/ZenFlow-Focus-Hub" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-700/50 rounded-md text-[10px] font-semibold text-slate-300 hover:text-white transition-all whitespace-nowrap">
          Code
        </a>
        <a href="https://zen-flow-blush.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 rounded-md text-[10px] font-semibold text-brand-400 hover:text-brand-300 transition-all whitespace-nowrap">
          Live Demo
        </a>
      </div>
    </div>

    {/* Project 2: Buttons With A Brain */}
    <div className="glass-card rounded-xl p-4 hover:border-fuchsia-500/30 transition-colors group relative overflow-hidden flex flex-col">
      <div className="absolute top-0 right-0 w-20 h-20 bg-fuchsia-500/10 rounded-full blur-2xl group-hover:bg-fuchsia-500/20 transition-all"></div>
      
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-8 rounded-lg bg-fuchsia-900/30 border border-fuchsia-500/20 flex shrink-0 items-center justify-center text-fuchsia-400">
          <MousePointerClick className="w-4 h-4" />
        </div>
        <h3 className="text-sm font-bold text-white">Buttons With A Brain</h3>
      </div>
      
      <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
        An exploration into generative UI and micro-interactions. Features stateful "smart" buttons with AI-driven behavior.
      </p>
      
      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-semibold text-slate-300">React</span>
        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-semibold text-slate-300">Vite</span>
        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-semibold text-slate-300">Generative UI</span>
      </div>
      
      <div className="flex items-center gap-2 mt-auto pt-2 border-t border-zinc-800/50">
        <a href="https://github.com/Atisha-Priyadarshani/Buttons-With-A-Brain" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-700/50 rounded-md text-[10px] font-semibold text-slate-300 hover:text-white transition-all whitespace-nowrap">
          Code
        </a>
        <a href="https://buttons-with-a-brain-ten.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 bg-fuchsia-500/10 hover:bg-fuchsia-500/20 border border-fuchsia-500/30 rounded-md text-[10px] font-semibold text-fuchsia-400 hover:text-fuchsia-300 transition-all whitespace-nowrap">
          Live Demo
        </a>
      </div>
    </div>

    {/* Project 3: Cypher 3D Keyboard */}
    <div className="glass-card rounded-xl p-4 hover:border-[#2a5a8f]/50 transition-colors group relative overflow-hidden flex flex-col">
      <div className="absolute top-0 right-0 w-20 h-20 bg-[#1e3a5f]/30 rounded-full blur-2xl group-hover:bg-[#2a5a8f]/30 transition-all"></div>
      
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-8 rounded-lg bg-[#1e3a5f]/50 border border-[#2a5a8f]/40 flex shrink-0 items-center justify-center text-[#8cb4df]">
          <Keyboard className="w-4 h-4" />
        </div>
        <h3 className="text-sm font-bold text-white">Cypher 3D Keyboard</h3>
      </div>
      
      <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
        A premium, highly interactive 3D WebGL product configurator built with React Three Fiber.
      </p>
      
      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-semibold text-slate-300">Three.js</span>
        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-semibold text-slate-300">WebGL</span>
      </div>
      
      <div className="flex items-center gap-2 mt-auto pt-2 border-t border-zinc-800/50">
        <a href="https://github.com/Atisha-Priyadarshani/Cypher-Keyboard-3D" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-700/50 rounded-md text-[10px] font-semibold text-slate-300 hover:text-white transition-all whitespace-nowrap">
          Code
        </a>
        <a href="https://cypher-keyboard-3d.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 bg-[#1e3a5f]/20 hover:bg-[#1e3a5f]/40 border border-[#2a5a8f]/30 rounded-md text-[10px] font-semibold text-[#8cb4df] hover:text-[#a5c6e8] transition-all whitespace-nowrap">
          Live Demo
        </a>
      </div>
    </div>
  </div>
);

type Message = {
  id: string;
  role: 'user' | 'model';
  text: string;
};

export function PersonalAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'model', text: "Hi! I'm Dipsha, Atisha's AI Assistant. Ask me anything about her skills, education, or projects!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const messagesRef = useRef(messages);
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const submitMessage = async (userMessage: string, currentHistory: Message[]) => {
    if (!userMessage.trim() || isLoading) return;

    if (!import.meta.env.VITE_GEMINI_API_KEY) {
      alert("Please add VITE_GEMINI_API_KEY to your .env file!");
      return;
    }

    const userMsgId = Date.now().toString();
    const botMsgId = (Date.now() + 1).toString();
    
    setMessages(prev => [...prev, { id: userMsgId, role: 'user', text: userMessage }]);
    setIsLoading(true);

    // Rate Limiting Logic (Max 20 messages per session)
    const sessionKey = 'ai_chat_count';
    const currentCount = parseInt(sessionStorage.getItem(sessionKey) || '0', 10);
    
    if (currentCount >= 20) {
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          id: botMsgId, 
          role: 'model', 
          text: "I've reached my maximum conversation limit for this session! If you'd like to chat more, please reach out to Atisha directly via LinkedIn or Email." 
        }]);
        setIsLoading(false);
      }, 1000);
      return;
    }

    try {
      // Filter out the initial welcome message since Gemini requires history to start with a 'user' role
      const history = currentHistory
        .filter(m => m.id !== '1')
        .map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        }));
      
      // Add empty bot message to stream into immediately
      setMessages(prev => [...prev, { id: botMsgId, role: 'model', text: '' }]);

      const chat = model.startChat({ history });
      const result = await chat.sendMessageStream(userMessage);
      
      // Successfully sent message, increment counter
      sessionStorage.setItem(sessionKey, (currentCount + 1).toString());
      
      let fullResponse = '';
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        
        // Stream 2 characters at a time for an ultra-smooth typewriter effect
        for (let i = 0; i < chunkText.length; i += 2) {
          fullResponse += chunkText.slice(i, i + 2);
          setMessages(prev => prev.map(msg => 
            msg.id === botMsgId ? { ...msg, text: fullResponse } : msg
          ));
          // Tiny delay guarantees visual rendering
          await new Promise(resolve => setTimeout(resolve, 8));
        }
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        id: botMsgId, 
        role: 'model', 
        text: "Sorry, I'm having trouble connecting right now. Please try again later or check the API key!" 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = input;
    setInput('');
    await submitMessage(query, messagesRef.current);
  };

  useEffect(() => {
    const handleTrigger = (e: any) => {
      setIsOpen(true);
      if (e.detail) {
        submitMessage(e.detail, messagesRef.current);
      }
    };
    window.addEventListener('trigger-ai-chat' as any, handleTrigger);
    return () => window.removeEventListener('trigger-ai-chat' as any, handleTrigger);
  }, [isLoading]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 240); // slightly less than the 250ms CSS animation to prevent flickering
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 p-4 bg-brand-500 text-slate-900 rounded-full shadow-lg shadow-brand-500/20 hover:scale-105 transition-transform z-50 group flex items-center justify-center"
        >
          <Flower className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </button>
      )}

      {/* Centered Chat Modal */}
      {isOpen && (
        <div 
          onClick={handleClose}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 ${isClosing ? 'animate-overlay-fade-out' : 'animate-overlay-fade'}`}>
          <div 
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl h-[600px] max-h-[85vh] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden relative ${isClosing ? 'animate-modal-close' : 'animate-modal-pop'}`}>
            {/* Header */}
          <div className="px-4 py-3 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center">
                <Flower className="w-4 h-4 text-brand-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Dipsha</h3>
                <p className="text-xs text-brand-400 font-medium">AI Recruiter Assistant</p>
              </div>
            </div>
            <button 
              onClick={handleClose}
              className="text-zinc-400 hover:text-white transition-colors p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-brand-500 text-slate-900 font-medium rounded-tr-sm' 
                    : 'bg-zinc-900 border border-zinc-800 text-slate-200 rounded-tl-sm'
                }`}>
                  {msg.role === 'user' ? (
                    msg.text
                  ) : (
                    <div className="markdown-content prose prose-invert prose-sm max-w-none">
                      <ReactMarkdown>{msg.text.replace('[RENDER_PROJECTS_UI]', '')}</ReactMarkdown>
                      {msg.text.includes('[RENDER_PROJECTS_UI]') && <ChatProjectCards />}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl rounded-tl-sm px-4 py-3.5">
                  <div className="flex gap-1 items-center h-2">
                    <div className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-zinc-800 bg-zinc-950 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={150}
              placeholder="Ask about Atisha's skills..."
              className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isLoading}
              className="w-10 h-10 bg-brand-500 hover:bg-brand-400 text-slate-900 rounded-xl flex items-center justify-center disabled:opacity-50 disabled:hover:bg-brand-500 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
