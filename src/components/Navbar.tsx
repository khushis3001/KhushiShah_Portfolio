import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, Terminal } from 'lucide-react';

interface NavbarProps {
  onPromptClick: () => void;
}

export default function Navbar({ onPromptClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Identify active section on scroll
      const scrollPosition = window.scrollY + 120;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // offset for sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4 pointer-events-none">
      <motion.div
        animate={{
          width: isScrolled ? 'max-content' : '92%',
          maxWidth: isScrolled ? '680px' : '1200px',
          borderRadius: isScrolled ? '999px' : '24px',
          paddingLeft: isScrolled ? '24px' : '32px',
          paddingRight: isScrolled ? '24px' : '32px',
          backgroundColor: isScrolled ? 'rgba(15, 12, 41, 0.85)' : 'rgba(255, 255, 255, 0.05)',
          borderColor: isScrolled ? 'rgba(168, 85, 247, 0.35)' : 'rgba(255, 255, 255, 0.08)',
          boxShadow: isScrolled 
            ? '0 10px 30px -10px rgba(168, 85, 247, 0.45), inset 0 1px 1px 0 rgba(255, 255, 255, 0.15)' 
            : '0 4px 20px -5px rgba(0, 0, 0, 0.3)',
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
        className="glass-panel w-full h-16 flex items-center justify-between pointer-events-auto relative overflow-visible"
      >
        {/* Brand Logo */}
        <div 
          onClick={() => scrollToSection('home')} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_12px_rgba(168,85,247,0.5)] group-hover:scale-105 transition-transform duration-300">
            <Terminal size={16} className="text-white" />
          </div>
          {!isScrolled && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-display font-bold text-sm tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-fuchsia-200 to-purple-400"
            >
              KHUSHI.DEV
            </motion.span>
          )}
        </div>

        {/* Desktop Navigation links */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3.5 py-1.5 text-xs font-medium tracking-wide font-sans rounded-full transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? 'text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-gradient-to-r from-violet-600/60 to-fuchsia-600/60 border border-violet-400/30 rounded-full -z-10 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* PTCF Prompt Button */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={onPromptClick}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold font-display text-white rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 shadow-[0_4px_12px_rgba(168,85,247,0.4)] hover:shadow-[0_4px_20px_rgba(168,85,247,0.6)] active:scale-95 transition-all duration-300 cursor-pointer border border-violet-400/30"
          >
            <Sparkles size={13} className="animate-pulse" />
            PTCF Prompt
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onPromptClick}
            className="p-1.5 rounded-full bg-gradient-to-r from-violet-600/80 to-fuchsia-600/80 text-white border border-violet-400/30 hover:scale-105 active:scale-95 transition-transform"
            title="Export PTCF Prompt"
          >
            <Sparkles size={14} />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-20 left-0 right-0 glass-panel-heavy rounded-2xl p-4 flex flex-col gap-2 pointer-events-auto"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive 
                        ? 'bg-gradient-to-r from-violet-600/40 to-fuchsia-600/40 border border-violet-500/30 text-white' 
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onPromptClick();
                }}
                className="w-full flex items-center justify-center gap-2 mt-2 px-4 py-3 text-sm font-semibold font-display text-white rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 border border-violet-400/30"
              >
                <Sparkles size={15} />
                PTCF Prompt Blueprint
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
