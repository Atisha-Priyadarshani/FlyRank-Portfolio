import { Focus, MousePointerClick, Keyboard, Send } from 'lucide-react';

function App() {
  return (
    <div className="antialiased min-h-screen relative overflow-x-hidden selection:bg-brand-500 selection:text-white flex flex-col">
      {/* Ambient Background Glow */}
      <div className="bg-glow"></div>
      <div className="bg-glow"
        style={{ top: 'auto', bottom: '-10%', left: 'auto', right: '-10%', background: 'radial-gradient(circle, rgba(217, 70, 239, 0.1) 0%, rgba(9, 9, 11, 0) 70%)' }}>
      </div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 glass-card border-b border-slate-800/50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold tracking-tight text-lg text-white">Atisha<span className="text-brand-400">.</span></span>
          <div className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-slate-300">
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
      <main className="max-w-5xl mx-auto px-6 pt-32 pb-12 flex-grow w-full">

        {/* Hero Section */}
        <section id="about" className="py-16 md:py-24 animate-fade-in-up">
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
            <a href="https://drive.google.com/file/d/1-9ZLWA1T2aaGN43osiImZOAbd9LksnSD/view?usp=sharing" target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 glass-card hover:bg-zinc-800 rounded-lg text-sm font-medium transition-colors border border-zinc-700">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" x2="8" y1="13" y2="13" />
                <line x1="16" x2="8" y1="17" y2="17" />
                <line x1="10" x2="8" y1="9" y2="9" />
              </svg>
              Resume / CV
            </a>
          </div>
        </section>

        {/* Projects / Capstone Section */}
        <section id="work" className="py-16 border-t border-slate-800/50">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-white tracking-tight">Featured Work</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project 1: ZenFlow Focus Hub */}
            <div className="glass-card rounded-2xl p-8 hover:border-brand-500/30 transition-colors group relative overflow-hidden flex flex-col h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-3xl group-hover:bg-brand-500/20 transition-all"></div>
              
              <div className="w-12 h-12 rounded-xl bg-brand-900/50 border border-brand-500/20 flex items-center justify-center text-brand-400 mb-6">
                <Focus className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">ZenFlow Focus Hub</h3>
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
              
              <div className="w-12 h-12 rounded-xl bg-fuchsia-900/30 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 mb-6">
                <MousePointerClick className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">Buttons With A Brain</h3>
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
              
              <div className="w-12 h-12 rounded-xl bg-[#1e3a5f]/50 border border-[#2a5a8f]/40 flex items-center justify-center text-[#8cb4df] mb-6">
                <Keyboard className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">Cypher 3D Keyboard</h3>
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
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 border-t border-slate-800/50">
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
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 pt-12 pb-8 mt-auto flex flex-col items-center justify-center gap-6">
        <a 
          href="https://flyrank.com/verify/graduate" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-zinc-900 to-zinc-800 border border-zinc-700/50 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300 group"
        >
          <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-brand-400 group-hover:text-brand-300 transition-colors" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold leading-none mb-1">Certified By</span>
            <span className="text-sm font-black text-white tracking-wide leading-none">FlyRank AI</span>
          </div>
        </a>
        <p className="text-sm text-slate-500">Built with precision by Atisha Priyadarshani. &copy; 2026</p>
      </footer>
    </div>
  )
}

export default App
