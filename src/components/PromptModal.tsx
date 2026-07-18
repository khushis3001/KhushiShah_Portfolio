import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Sparkles, Terminal, BookOpen, AlertCircle } from 'lucide-react';

interface PromptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PromptModal({ isOpen, onClose }: PromptModalProps) {
  const [copied, setCopied] = useState(false);

  const ptcfPrompt = `[PERSONA]
Act as an elite Senior Prompt Engineer, Principal Frontend Engineer, and Lead UI/UX Visual Designer specializing in modern React, Tailwind CSS, and fluid motion micro-interactions. You possess extreme aesthetic taste, prioritizing gorgeous layout density, high-contrast typography, and beautiful glassmorphism.

[TASK]
Design and implement a highly polished, responsive, single-screen scrolling portfolio website for Khushi Shah, a second-year (BE-2) Computer Science Engineering student at The Maharaja Sayajirao University Of Baroda (MSU Baroda). The portfolio must feel exceptionally premium and professional.

[CONTEXT]
Implement the following specifications with extreme precision:
1. Palette: Deep celestial slate background (#050212) with vibrant royal purple, violet, and fuchsia gradients, and glowing ambient backdrop blur spots.
2. Glassy Theme: All containers should use heavy backdrop filters (blur 16px to 20px) with custom thin border lines (white/8% opacity) to achieve a modern glassy panel layout.
3. Rounded Navbar: Floating top header with rounded border. When scrolled (>40px), shrink navbar width smoothly from full screen to a compact floating pill, changing border glows in real-time.
4. Hero Typography Effect: Beautiful typing typewriter text on sub-headings, dynamically looping: "BE-2 Computer Science Student", "MSU Baroda Tech Leader", "Full Stack Web Developer", "UI/UX Design Enthusiast", "Senior Prompt Engineer". Include a custom blinking terminal cursor.
5. Structured Sections:
   - About Me: Deep academic context highlighting MSU Baroda computer science courses, design philosophy, and values.
   - Skills: Categorized grids (Languages, Frameworks, Version Control) with customized colorful glowing progress bars and Lucide icons.
   - Experience Timeline: Highlights leadership as Club President at Dev Infinity Club (coordinating 500+ peers, workshops, hackathons) and Web Team Member at Code Vimarsh Club (crafting fast responsive registration systems).
   - Projects Grid: Interactive categories with click-to-expand details modals.
   - Achievements: Beautiful chronological timeline with dates and glassy honors badges.
   - Contact Form: Clean glassy inputs with full feedback, simulated submission overlays, and copied-to-clipboard email utilities.

[FORMAT]
Provide a highly modular, clean React + TypeScript SPA structured with:
- Dedicated types definition file (/src/types.ts)
- Static data module (/src/data.ts) for simple edits
- Polished utility Tailwind styles with custom @theme variables
- Interactive animations powered by motion/react`;

  const handleCopy = () => {
    navigator.clipboard.writeText(ptcfPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 24, stiffness: 220 }}
            className="relative z-10 w-full max-w-3xl glass-panel-heavy rounded-2xl p-6 md:p-8 border border-violet-500/30 shadow-2xl flex flex-col h-[85vh] md:h-[80vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/5">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-violet-600/20 border border-violet-500/35 text-violet-400">
                  <Terminal size={18} />
                </div>
                <div>
                  <h3 className="font-display font-black text-lg md:text-xl text-white">
                    PTCF Prompt Blueprints
                  </h3>
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest block mt-0.5">
                    Senior Prompt Engineering Blueprint
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Explanation card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5 p-4 rounded-xl bg-violet-950/20 border border-violet-500/10">
              <div className="flex items-start gap-2 text-xs text-gray-300">
                <Sparkles className="text-violet-400 mt-0.5 shrink-0" size={13} />
                <div>
                  <span className="font-bold block text-white">P - Persona</span>
                  Define AI role & technical level.
                </div>
              </div>
              <div className="flex items-start gap-2 text-xs text-gray-300">
                <BookOpen className="text-fuchsia-400 mt-0.5 shrink-0" size={13} />
                <div>
                  <span className="font-bold block text-white">T & C - Task & Context</span>
                  Core requirements & project details.
                </div>
              </div>
              <div className="flex items-start gap-2 text-xs text-gray-300">
                <AlertCircle className="text-violet-400 mt-0.5 shrink-0" size={13} />
                <div>
                  <span className="font-bold block text-white">F - Format</span>
                  Code organization & file structure.
                </div>
              </div>
            </div>

            {/* Prompt Codebox */}
            <div className="grow overflow-y-auto mb-6 p-4 rounded-xl bg-slate-950/80 border border-white/5 font-mono text-xs md:text-[13px] leading-relaxed text-gray-300 select-all scrollbar-thin scrollbar-thumb-violet-900 scrollbar-track-transparent">
              <pre className="whitespace-pre-wrap font-sans md:font-mono">{ptcfPrompt}</pre>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-white/5">
              <button
                onClick={onClose}
                className="px-5 py-3 rounded-xl text-xs font-semibold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                Close Blueprint
              </button>
              
              <button
                onClick={handleCopy}
                className="flex-1 flex items-center justify-center gap-2.5 py-3 px-5 text-xs font-bold font-display text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 shadow-[0_4px_12px_rgba(168,85,247,0.3)] hover:shadow-[0_4px_20px_rgba(168,85,247,0.5)] cursor-pointer transition-all rounded-xl border border-violet-400/30"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-emerald-300" />
                    <span>Copied Blueprint to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy Entire PTCF Prompt</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
