import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import PromptModal from './components/PromptModal';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [isPromptModalOpen, setIsPromptModalOpen] = useState(false);

  // Helper to scroll to contact section from Hero
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Helper to scroll to projects section from Hero
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050212] overflow-x-hidden font-sans select-none antialiased">
      
      {/* Dynamic tech-grid overlay background */}
      <div className="absolute inset-0 tech-grid opacity-[0.12] pointer-events-none z-0" />

      {/* Persistent Navbar component */}
      <Navbar onPromptClick={() => setIsPromptModalOpen(true)} />

      {/* Main Container */}
      <main className="relative z-10">
        
        {/* Hero Section */}
        <Hero onContactClick={scrollToContact} onProjectsClick={scrollToProjects} />

        {/* Elegant Section Separators with Glow */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

        {/* About Me Section */}
        <About />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-fuchsia-500/20 to-transparent" />

        {/* Skills Section */}
        <Skills />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

        {/* Experience Section */}
        <Experience />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-fuchsia-500/20 to-transparent" />

        {/* Projects Section */}
        <Projects />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

        {/* Achievements Section */}
        <Achievements />

        <div className="w-full h-px bg-gradient-to-r from-transparent via-fuchsia-500/20 to-transparent" />

        {/* Contact Me Section */}
        <Contact />

      </main>

      {/* Footer Details */}
      <footer className="relative z-10 border-t border-white/5 py-8 text-center text-xs text-gray-500 bg-[#03010b]">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Khushi Shah. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            <span className="font-mono text-gray-400">BE-2 Computer Science Student @ MSU Baroda</span>
          </div>
        </div>
      </footer>

      {/* Dedicated Floating Prompt Trigger for Senior Prompt Engineer vibe */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsPromptModalOpen(true)}
          className="flex items-center gap-2 px-4 py-3 text-xs font-bold font-display rounded-full bg-gradient-to-r from-violet-600/90 to-fuchsia-600/90 border border-violet-400/30 text-white shadow-[0_4px_16px_rgba(168,85,247,0.4)] hover:shadow-[0_4px_24px_rgba(168,85,247,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title="Open AI Studio Prompt Blueprint"
        >
          <Sparkles size={14} className="animate-pulse" />
          <span>PTCF Prompt Blueprint</span>
        </button>
      </div>

      {/* Full PTCF Prompt modal view */}
      <PromptModal isOpen={isPromptModalOpen} onClose={() => setIsPromptModalOpen(false)} />

    </div>
  );
}
