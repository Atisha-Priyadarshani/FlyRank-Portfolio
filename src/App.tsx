import { Focus, MousePointerClick, Keyboard, Send, Flower, Sparkles, Download } from 'lucide-react';
import { useState, useEffect, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';

const PersonalAgent = lazy(() => import('./components/PersonalAgent').then(m => ({ default: m.PersonalAgent })));

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    // Dispatch custom event to trigger AI chat
    window.dispatchEvent(new CustomEvent('trigger-ai-chat', { detail: searchQuery.trim() }));
    setSearchQuery('');
  };

  return (
    <div className="antialiased min-h-screen relative overflow-x-hidden selection:bg-brand-500 selection:text-white flex flex-col">
      {/* Ambient Background Glow */}
      <div className="bg-glow"></div>
      <div className="bg-glow"
        style={{ top: 'auto', bottom: '-10%', left: 'auto', right: '-10%', background: 'radial-gradient(circle, rgba(217, 70, 239, 0.1) 0%, rgba(9, 9, 11, 0) 70%)' }}>
      </div>

      <nav className="fixed w-full z-50 glass-card border-b border-slate-800/50 transition-all duration-300">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold tracking-tight text-lg text-white whitespace-nowrap">Atisha<span className="text-brand-400">.</span></span>
          
          {/* Scrolled Small Search Bar */}
          <div className={`flex-grow mx-4 md:mx-8 transition-all duration-500 ease-out hidden sm:block ${isScrolled ? 'opacity-100 translate-y-0 scale-100 max-w-sm' : 'opacity-0 -translate-y-4 scale-95 max-w-0 overflow-hidden pointer-events-none'}`}>
             <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/50 border border-brand-500/20 hover:border-brand-500/40 transition-colors shadow-inner">
               <Flower className="w-4 h-4 text-brand-400 flex-shrink-0" />
               <input 
                 type="text"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 placeholder="Ask Dipsha..." 
                 className="bg-transparent border-none outline-none text-slate-200 w-full text-xs placeholder:text-slate-500" 
               />
             </form>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-slate-300 flex-shrink-0">
            <a href="#about" className="nav-link hidden sm:block">About</a>
            <a href="#work" className="nav-link hidden sm:block">Work</a>
            <a href="#contact"
              className="px-4 py-2 bg-brand-500 hover:bg-brand-400 text-slate-900 rounded-full font-semibold transition-colors duration-300 whitespace-nowrap">
              Get in touch
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 pt-24 pb-12 flex-grow w-full relative">
        
        {/* Floating AI Search Bar */}
        <div className={`relative z-40 mb-12 mt-4 max-w-xl mx-auto transition-all duration-500 ease-out origin-top ${isScrolled ? 'opacity-0 scale-95 pointer-events-none -translate-y-8' : 'opacity-100 scale-100 translate-y-0'}`}>
          <form onSubmit={handleSearchSubmit} className="glass-card flex items-center gap-3 p-2 rounded-full border border-brand-500/30 shadow-lg shadow-brand-500/10 hover:shadow-brand-500/20 transition-all group">
            <div className="bg-brand-500/20 p-2 rounded-full flex items-center justify-center ml-1">
              <Flower className="w-5 h-5 text-brand-400 group-hover:rotate-12 transition-transform" />
            </div>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ask Dipsha anything about Atisha..." 
              className="bg-transparent border-none outline-none text-slate-200 flex-grow px-2 text-sm placeholder:text-slate-500" 
            />
            <button type="submit" className="bg-zinc-800 hover:bg-brand-500 hover:text-black text-brand-400 p-2.5 rounded-full transition-colors mr-1">
              <Sparkles className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Hero Section */}
        <motion.section id="about" className="pb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }}>
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-900/30 border border-brand-500/20 text-brand-400 text-xs font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Available for opportunities
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight mb-6">
            Hi, I'm Atisha. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-blue-500">
              I engineer digital experiences.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed font-light">
            I am a Frontend Developer obsessed with building pixels that perform. I bridge the gap between design and clean
            architecture to craft high-performance, accessible, and intuitive web applications.
          </p>

          {/* Social Links */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4">
            <a href="https://github.com/Atisha-Priyadarshani" target="_blank" rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 glass-card hover:bg-zinc-800 rounded-lg text-sm font-medium transition-colors border border-zinc-700">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path
                  d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/atisha04" target="_blank" rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 glass-card hover:bg-zinc-800 rounded-lg text-sm font-medium transition-colors border border-zinc-700">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </a>
            <a href="/resume.pdf" download="Atisha_Resume.pdf"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-500/10 hover:bg-brand-500/20 text-brand-400 rounded-lg text-sm font-medium transition-colors border border-brand-500/30">
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </motion.section>

        {/* Education & Skills Section */}
        <motion.section id="experience" className="py-16 border-t border-slate-800/50" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Education Timeline */}
            <div className="animate-fade-in-up">
              <h2 className="text-2xl font-bold text-white tracking-tight mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400 shadow-inner">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                </div>
                Experience & Education
              </h2>
              <div className="relative border-l border-slate-700/50 ml-4 space-y-8 pb-4">
                
                <div className="relative pl-8 group">
                  <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-yellow-400 ring-4 ring-zinc-950 group-hover:scale-125 transition-transform shadow-[0_0_10px_rgba(250,204,21,0.5)]"></span>
                  <div className="glass-card p-5 rounded-xl hover:border-yellow-500/30 transition-colors border border-yellow-500/20 bg-yellow-500/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl"></div>
                    <div className="text-xs text-yellow-400 font-bold tracking-wider uppercase mb-1 flex items-center justify-between">
                      <span>Present</span>
                      <span className="flex items-center gap-1 bg-yellow-500/20 px-2 py-0.5 rounded text-[10px] text-yellow-300 border border-yellow-500/20">
                        🏆 Top 15 Leaderboard
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-yellow-300 transition-colors">Frontend AI Engineering Intern</h3>
                    <p className="text-sm text-slate-300 mb-3 font-semibold">FlyRank AI</p>
                  </div>
                </div>

                <div className="relative pl-8 group">
                  <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-brand-400 ring-4 ring-zinc-950 group-hover:scale-125 transition-transform"></span>
                  <div className="glass-card p-5 rounded-xl hover:border-brand-500/30 transition-colors">
                    <div className="text-xs text-brand-400 font-bold tracking-wider uppercase mb-1">2025 - Present</div>
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-brand-300 transition-colors">Master of Computer Applications</h3>
                    <p className="text-sm text-slate-400 mb-3">ITER, Siksha O Anusandhan University, Bhubaneswar</p>
                    <div className="inline-flex px-2.5 py-1 rounded-md bg-zinc-800/80 border border-zinc-700 text-xs font-semibold text-slate-200">SGPA: 8.3</div>
                  </div>
                </div>

                <div className="relative pl-8 group">
                  <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-slate-500 ring-4 ring-zinc-950 group-hover:scale-125 transition-transform group-hover:bg-brand-400"></span>
                  <div className="glass-card p-5 rounded-xl hover:border-slate-500/30 transition-colors">
                    <div className="text-xs text-slate-400 font-bold tracking-wider uppercase mb-1">2022 - 2025</div>
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-slate-200 transition-colors">B.Sc. in Computer Science</h3>
                    <p className="text-sm text-slate-400 mb-3">Rajdhani College, Bhubaneswar</p>
                    <div className="inline-flex px-2.5 py-1 rounded-md bg-zinc-800/80 border border-zinc-700 text-xs font-semibold text-slate-200">CGPA: 8.90 (A+ Distinction)</div>
                  </div>
                </div>

                <div className="relative pl-8 group">
                  <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-slate-600 ring-4 ring-zinc-950 group-hover:scale-125 transition-transform group-hover:bg-slate-400"></span>
                  <div className="glass-card p-5 rounded-xl hover:border-slate-500/30 transition-colors">
                    <div className="text-xs text-slate-500 font-bold tracking-wider uppercase mb-1">2022</div>
                    <h3 className="text-base font-bold text-slate-300 mb-1">Higher Secondary Education</h3>
                    <p className="text-sm text-slate-400 mb-3">Rajdhani Higher Secondary School, Bhubaneswar</p>
                    <div className="inline-flex px-2.5 py-1 rounded-md bg-zinc-800/80 border border-zinc-700 text-xs font-semibold text-slate-300">62.50%</div>
                  </div>
                </div>
                
                <div className="relative pl-8 group">
                  <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-slate-700 ring-4 ring-zinc-950 group-hover:scale-125 transition-transform group-hover:bg-slate-500"></span>
                  <div className="glass-card p-5 rounded-xl hover:border-slate-600/30 transition-colors">
                    <div className="text-xs text-slate-500 font-bold tracking-wider uppercase mb-1">2020</div>
                    <h3 className="text-base font-bold text-slate-400 mb-1">Matriculation (Class X)</h3>
                    <p className="text-sm text-slate-500 mb-3">Ramakrishna Sikshya Kendra, Jayadev Vihar</p>
                    <div className="inline-flex px-2.5 py-1 rounded-md bg-zinc-800/50 border border-zinc-700/50 text-xs font-semibold text-slate-400">74.67%</div>
                  </div>
                </div>

              </div>
            </div>

            {/* Technical Skills Bento */}
            <div className="animate-fade-in-up" style={{animationDelay: '100ms'}}>
              <h2 className="text-2xl font-bold text-white tracking-tight mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-inner">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                </div>
                Technical Arsenal
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                
                {/* Programming Languages */}
                <div className="col-span-2 sm:col-span-1 glass-card p-6 rounded-2xl border-t-2 border-t-purple-500/50 hover:bg-zinc-800/50 transition-colors shadow-lg">
                  <h3 className="text-slate-300 font-semibold mb-4 text-sm uppercase tracking-widest flex items-center gap-2">
                    <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
                    Languages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-lg text-sm font-medium hover:bg-purple-500/20 hover:border-purple-500/40 transition-colors cursor-default">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" alt="Java" className="w-4 h-4" />
                      Core Java
                    </span>
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-lg text-sm font-medium hover:bg-purple-500/20 hover:border-purple-500/40 transition-colors cursor-default">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" alt="JavaScript" className="w-4 h-4" />
                      JavaScript
                    </span>
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-lg text-sm font-medium hover:bg-purple-500/20 hover:border-purple-500/40 transition-colors cursor-default">
                      <svg className="w-4 h-4 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
                      SQL
                    </span>
                  </div>
                </div>

                {/* Frontend */}
                <div className="col-span-2 sm:col-span-1 glass-card p-6 rounded-2xl border-t-2 border-t-blue-500/50 hover:bg-zinc-800/50 transition-colors shadow-lg">
                  <h3 className="text-slate-300 font-semibold mb-4 text-sm uppercase tracking-widest flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                    Frontend
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-lg text-sm font-medium hover:bg-blue-500/20 hover:border-blue-500/40 transition-colors cursor-default">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React" className="w-4 h-4" />
                      React.js
                    </span>
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-lg text-sm font-medium hover:bg-blue-500/20 hover:border-blue-500/40 transition-colors cursor-default">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind" className="w-4 h-4" />
                      Tailwind CSS
                    </span>
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-lg text-sm font-medium hover:bg-blue-500/20 hover:border-blue-500/40 transition-colors cursor-default">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" alt="HTML5" className="w-4 h-4" />
                      HTML5
                    </span>
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-lg text-sm font-medium hover:bg-blue-500/20 hover:border-blue-500/40 transition-colors cursor-default">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" alt="CSS3" className="w-4 h-4" />
                      CSS3
                    </span>
                  </div>
                </div>

                {/* Database */}
                <div className="col-span-2 sm:col-span-1 glass-card p-6 rounded-2xl border-t-2 border-t-emerald-500/50 hover:bg-zinc-800/50 transition-colors shadow-lg">
                  <h3 className="text-slate-300 font-semibold mb-4 text-sm uppercase tracking-widest flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><ellipse cx="12" cy="5" rx="9" ry="3"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
                    Database
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-lg text-sm font-medium hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-colors cursor-default">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" className="w-4 h-4" />
                      PostgreSQL
                    </span>
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-lg text-sm font-medium hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-colors cursor-default">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" alt="Supabase" className="w-4 h-4" />
                      Supabase
                    </span>
                  </div>
                </div>

                {/* Tools & Workflow */}
                <div className="col-span-2 sm:col-span-1 glass-card p-6 rounded-2xl border-t-2 border-t-amber-500/50 hover:bg-zinc-800/50 transition-colors shadow-lg">
                  <h3 className="text-slate-300 font-semibold mb-4 text-sm uppercase tracking-widest flex items-center gap-2">
                    <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><line x1="6" y1="3" x2="6" y2="15" strokeWidth="2" strokeLinecap="round"/><circle cx="18" cy="6" r="3" strokeWidth="2"/><circle cx="6" cy="18" r="3" strokeWidth="2"/><path strokeWidth="2" strokeLinecap="round" d="M18 9a9 9 0 0 1-9 9"/></svg>
                    Tools & Version Control
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 text-amber-300 border border-amber-500/20 rounded-lg text-sm font-medium hover:bg-amber-500/20 hover:border-amber-500/40 transition-colors cursor-default">
                      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" alt="Git" className="w-4 h-4" />
                      Git
                    </span>
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 text-amber-300 border border-amber-500/20 rounded-lg text-sm font-medium hover:bg-amber-500/20 hover:border-amber-500/40 transition-colors cursor-default">
                      <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                      GitHub
                    </span>
                  </div>
                </div>
              </div>

              {/* Languages Known Section */}
              <div className="mt-8">
                <h2 className="text-xl font-bold text-white tracking-tight mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-400 shadow-inner">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  </div>
                  Languages Known
                </h2>
                
                <div className="glass-card p-6 rounded-2xl border-t-2 border-t-pink-500/50 shadow-lg">
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-3 bg-zinc-900/50 px-5 py-2.5 rounded-xl border border-zinc-700/50">
                      <div className="text-sm font-bold text-white">English</div>
                    </div>
                    <div className="flex items-center gap-3 bg-zinc-900/50 px-5 py-2.5 rounded-xl border border-zinc-700/50">
                      <div className="text-sm font-bold text-white">Hindi</div>
                    </div>
                    <div className="flex items-center gap-3 bg-zinc-900/50 px-5 py-2.5 rounded-xl border border-zinc-700/50">
                      <div className="text-sm font-bold text-white">Odia</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </motion.section>

        {/* Projects / Capstone Section */}
        <motion.section id="work" className="py-16 border-t border-slate-800/50" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }}>
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-white tracking-tight">Featured Work</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project 1: ZenFlow Focus Hub */}
            <div className="glass-card rounded-2xl p-8 hover:border-brand-500/30 transition-colors group relative overflow-hidden flex flex-col h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-3xl group-hover:bg-brand-500/20 transition-all"></div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-brand-900/50 border border-brand-500/20 flex shrink-0 items-center justify-center text-brand-400">
                  <Focus className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">ZenFlow Focus Hub</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-grow">
                A productivity and focus application designed to help users maintain flow states. Features built-in task management, Pomodoro timers, and distraction-free work modes.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] font-semibold text-slate-300">Next.js</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] font-semibold text-slate-300">React</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] font-semibold text-slate-300">Tailwind CSS</span>
              </div>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-zinc-800/50">
                <a href="https://github.com/Atisha-Priyadarshani/ZenFlow-Focus-Hub" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-700/50 rounded-lg text-xs font-semibold text-slate-300 hover:text-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                  Code
                </a>
                <a href="https://zen-flow-blush.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 rounded-lg text-xs font-semibold text-brand-400 hover:text-brand-300 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                  Live Demo
                </a>
              </div>
            </div>

            {/* Project 2: Buttons With A Brain */}
            <div className="glass-card rounded-2xl p-8 hover:border-fuchsia-500/30 transition-colors group relative overflow-hidden flex flex-col h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/10 rounded-full blur-3xl group-hover:bg-fuchsia-500/20 transition-all"></div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-fuchsia-900/30 border border-fuchsia-500/20 flex shrink-0 items-center justify-center text-fuchsia-400">
                  <MousePointerClick className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Buttons With A Brain</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-grow">
                An exploration into generative UI and micro-interactions. Features stateful "smart" buttons with complex hover states, dynamic loading animations, and AI-driven behavior.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] font-semibold text-slate-300">React</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] font-semibold text-slate-300">Vite</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] font-semibold text-slate-300">Generative UI</span>
              </div>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-zinc-800/50">
                <a href="https://github.com/Atisha-Priyadarshani/Buttons-With-A-Brain" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-700/50 rounded-lg text-xs font-semibold text-slate-300 hover:text-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                  Code
                </a>
                <a href="https://buttons-with-a-brain-ten.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-fuchsia-500/10 hover:bg-fuchsia-500/20 border border-fuchsia-500/30 rounded-lg text-xs font-semibold text-fuchsia-400 hover:text-fuchsia-300 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                  Live Demo
                </a>
              </div>
            </div>

            {/* Project 3: Cypher 3D Keyboard */}
            <div className="glass-card rounded-2xl p-8 hover:border-[#2a5a8f]/50 transition-colors group relative overflow-hidden flex flex-col h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#1e3a5f]/30 rounded-full blur-3xl group-hover:bg-[#2a5a8f]/30 transition-all"></div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#1e3a5f]/50 border border-[#2a5a8f]/40 flex shrink-0 items-center justify-center text-[#8cb4df]">
                  <Keyboard className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Cypher 3D Keyboard</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-grow">
                A premium, highly interactive 3D WebGL product configurator built with React Three Fiber. Features dynamic lighting, real-time material swapping, and strict Lighthouse performance optimizations.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] font-semibold text-slate-300">Three.js</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] font-semibold text-slate-300">React Three Fiber</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] font-semibold text-slate-300">WebGL</span>
              </div>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-zinc-800/50">
                <a href="https://github.com/Atisha-Priyadarshani/Cypher-Keyboard-3D" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-700/50 rounded-lg text-xs font-semibold text-slate-300 hover:text-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                  Code
                </a>
                <a href="https://cypher-keyboard-3d.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#1e3a5f]/20 hover:bg-[#1e3a5f]/40 border border-[#2a5a8f]/30 rounded-lg text-xs font-semibold text-[#8cb4df] hover:text-[#a5c6e8] transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section id="contact" className="py-16 border-t border-slate-800/50" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }}>
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white tracking-tight mb-4">Let's Connect</h2>
              <p className="text-slate-400">Have a project in mind or want to discuss AI engineering? Drop me a message.</p>
            </div>

            <form name="contact" action="/success.html" method="POST" data-netlify="true" className="glass-card rounded-2xl p-8 space-y-6">
              {/* Netlify requires this hidden input to identify the form */}
              <input type="hidden" name="form-name" value="contact" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300">Name</label>
                  <input type="text" id="name" name="name" required
                    className="w-full bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors placeholder:text-zinc-400"
                    placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300">Email</label>
                  <input type="email" id="email" name="email" required
                    className="w-full bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors placeholder:text-zinc-400"
                    placeholder="john@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium text-slate-300">Message</label>
                <textarea id="message" name="message" required rows={4}
                  className="w-full bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors placeholder:text-zinc-400 resize-y"
                  placeholder="Tell me about your project..."></textarea>
              </div>

              <button type="submit"
                className="w-full py-3 bg-brand-500 hover:bg-brand-400 text-slate-900 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center gap-2">
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 pt-12 pb-8 mt-auto flex flex-col items-center justify-center gap-6">
        <a 
          href="https://flyrank.com/verify/graduate" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-3 hover:scale-105 transition-transform duration-300 group"
        >
          <span className="mt-1.5 text-xs font-bold text-zinc-400 group-hover:text-white transition-colors uppercase tracking-[0.2em]">Certified By</span>
          <img src="/flyrank-ai.png" alt="FlyRank AI" className="h-6 sm:h-8 object-contain" />
        </a>
        <p className="text-sm text-slate-500">Built with precision by Atisha Priyadarshani. &copy; 2026</p>
      </footer>
      <Suspense fallback={null}>
        <PersonalAgent />
      </Suspense>
    </div>
  )
}

export default App
