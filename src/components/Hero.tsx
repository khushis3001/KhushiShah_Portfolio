import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowRight, MapPin, Sparkles, Award } from 'lucide-react';

interface HeroProps {
  onContactClick: () => void;
  onProjectsClick: () => void;
}

export default function Hero({ onContactClick, onProjectsClick }: HeroProps) {
  const titles = [
    'BE-2 Computer Science Student',
    'MSU Baroda Tech Leader',
    'Full Stack Web Developer',
    'UI/UX Design Enthusiast',
    'Senior Prompt Engineer'
  ];

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = titles[currentTitleIndex];

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          // Pause at full word
          timer = setTimeout(() => setIsDeleting(true), 1800);
          return;
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }

      setTypingSpeed(isDeleting ? 40 : 80);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTitleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden">
      {/* Absolute floating glowing orb background animations */}
      <div className="absolute top-1/4 left-1/4 w-[280px] h-[280px] md:w-[450px] md:h-[450px] rounded-full bg-violet-600/15 glow-spot animate-float-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full bg-fuchsia-600/15 glow-spot animate-float-medium" />
      <div className="absolute top-1/3 right-1/3 w-[150px] h-[150px] rounded-full bg-indigo-500/10 glow-spot animate-pulse-slow" />

      {/* Hero content container */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16">
        
        {/* Left column: Text Content */}
        <div className="flex-1 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel-light text-xs font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-fuchsia-300 border border-violet-500/20 mb-6"
          >
            <Sparkles size={12} className="text-violet-400 animate-spin-slow" />
            Computer Science Engineer
          </motion.div>

          {/* Typography Effect Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-display font-black tracking-tighter uppercase leading-[0.85] mb-6"
          >
            <span className="text-gray-400 block text-2xl sm:text-3xl tracking-widest font-mono font-medium mb-2">HEY, I'M</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-fuchsia-300">
              KHUSHI<br />SHAH
            </span>
          </motion.h1>

          {/* Animated typing subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-8 mb-6 flex items-center justify-center md:justify-start"
          >
            <span className="text-lg md:text-xl font-mono text-violet-300/95 font-medium">
              {currentText}
            </span>
            <span className="w-1.5 h-6 bg-fuchsia-400 ml-1.5 animate-pulse" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm md:text-base text-gray-300/85 max-w-lg leading-relaxed mb-8 font-sans"
          >
            Currently pursuing my Bachelor of Engineering (BE-2) in Computer Science at{' '}
            <span className="text-violet-200 font-medium">
              The Maharaja Sayajirao University Of Baroda (MSU)
            </span>
            . I craft immersive full-stack applications with beautiful glassmorphic visual designs, 
            interactive scrolling mechanics, and highly engineered AI interaction prompts.
          </motion.p>

          {/* Interactive buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-8"
          >
            <button
              onClick={onProjectsClick}
              className="w-full sm:w-auto px-6 py-3.5 text-xs font-semibold tracking-wider font-display text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl hover:from-violet-500 hover:to-fuchsia-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border border-violet-400/30 group"
            >
              Explore Projects
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
            <button
              onClick={onContactClick}
              className="w-full sm:w-auto px-6 py-3.5 text-xs font-semibold tracking-wider font-display text-gray-200 hover:text-white glass-panel hover:bg-white/5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              Get in Touch
            </button>
          </motion.div>

          {/* Social Icons Tray */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center justify-center md:justify-start gap-5 text-gray-400"
          >
            <a
              href="https://github.com/khushishahshah96"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:scale-110 p-2 rounded-full glass-panel-light hover:bg-white/5 border border-white/5 hover:border-violet-500/30 transition-all duration-300"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:scale-110 p-2 rounded-full glass-panel-light hover:bg-white/5 border border-white/5 hover:border-violet-500/30 transition-all duration-300"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:khushishahshah96@gmail.com"
              className="hover:text-white hover:scale-110 p-2 rounded-full glass-panel-light hover:bg-white/5 border border-white/5 hover:border-violet-500/30 transition-all duration-300"
            >
              <Mail size={18} />
            </a>
            <span className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-1.5 text-xs text-violet-300/80">
              <MapPin size={13} className="text-violet-400" />
              <span>MSU Baroda, Vadodara</span>
            </div>
          </motion.div>
        </div>

        {/* Right column: Interactive Premium Mockup Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring', damping: 20 }}
          className="w-full max-w-[340px] md:max-w-[360px]"
        >
          <div className="relative group">
            {/* Soft border gradient outline glow */}
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 opacity-30 group-hover:opacity-60 blur-lg transition duration-1000" />
            
            {/* Heavy Glass Card */}
            <div className="relative glass-panel rounded-3xl p-6 flex flex-col justify-between border-violet-500/20 overflow-hidden shadow-2xl">
              {/* Header card elements */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="px-2 py-0.5 rounded text-[10px] font-mono text-violet-300/80 bg-violet-950/40 border border-violet-500/20">
                  BE-2 Student Profile
                </div>
              </div>

              {/* Developer Avatar or Graphic Placeholder */}
              <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-violet-950 via-slate-900 to-fuchsia-950 border border-white/5 flex flex-col items-center justify-center p-4 relative overflow-hidden mb-6 group">
                {/* Visual grid in container */}
                <div className="absolute inset-0 tech-grid opacity-20" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 filter blur-xl animate-pulse-slow" />
                
                {/* Styled Avatar Frame */}
                <div className="relative z-10 w-24 h-24 rounded-full p-1 bg-gradient-to-r from-violet-400 to-fuchsia-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                  <div className="w-full h-full rounded-full bg-indigo-950 flex items-center justify-center overflow-hidden">
                    {/* Stylized monogram / initials instead of a raw photo, looking very chic */}
                    <span className="font-display font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-fuchsia-300 to-white">
                      KS
                    </span>
                  </div>
                </div>

                <div className="relative z-10 mt-3 flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-mono text-emerald-400 tracking-wider">
                    ACTIVE DEV
                  </span>
                </div>
              </div>

              {/* Quick stats on the card */}
              <div className="space-y-3.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400">CGPA (First Year)</span>
                  <span className="font-mono text-violet-300 font-bold flex items-center gap-1">
                    <Award size={12} className="text-amber-400" />
                    9.2 / 10
                  </span>
                </div>
                <hr className="border-white/5" />
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400">Position</span>
                  <span className="font-sans text-gray-200 font-semibold text-[11px]">
                    Club President @ Dev Infinity
                  </span>
                </div>
                <hr className="border-white/5" />
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400">University</span>
                  <span className="text-right font-sans text-fuchsia-300 text-[11px] font-medium">
                    MSU Baroda
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
