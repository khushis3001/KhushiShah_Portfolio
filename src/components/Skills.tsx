import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS_DATA } from '../data';
import { Skill } from '../types';
import * as LucideIcons from 'lucide-react';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Language' | 'Framework' | 'Tool / Version Control'>('All');

  const categories: ('All' | 'Language' | 'Framework' | 'Tool / Version Control')[] = [
    'All',
    'Language',
    'Framework',
    'Tool / Version Control',
  ];

  const filteredSkills = selectedCategory === 'All'
    ? SKILLS_DATA
    : SKILLS_DATA.filter(skill => skill.category === selectedCategory);

  const renderIcon = (iconName: string, color: string) => {
    const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.Code2;
    return <IconComponent size={22} style={{ color }} />;
  };

  return (
    <section id="skills" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-fuchsia-600/10 glow-spot" />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full glass-panel-light text-xs font-semibold text-violet-300 border border-violet-500/20 mb-3"
          >
            Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-black tracking-tighter uppercase"
          >
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Skills</span>
          </motion.h2>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`relative px-4 py-2 text-xs md:text-sm font-semibold tracking-wide rounded-full font-display cursor-pointer transition-all duration-300 ${
                selectedCategory === cat
                  ? 'text-white bg-gradient-to-r from-violet-600/80 to-fuchsia-600/80 border border-violet-400/30 shadow-[0_4px_12px_rgba(168,85,247,0.3)]'
                  : 'text-gray-400 hover:text-white glass-panel hover:bg-white/5 border border-white/5'
              }`}
            >
              {cat === 'Language' ? 'Languages' : cat === 'Framework' ? 'Frameworks' : cat === 'Tool / Version Control' ? 'Version Control & Tools' : 'All skills'}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-panel glass-card-hover rounded-2xl p-5 border-violet-500/10 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-violet-950/40 border border-violet-500/20 shadow-inner flex items-center justify-center">
                    {renderIcon(skill.icon, skill.color)}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-gray-100">{skill.name}</h3>
                    <span className="text-[10px] text-violet-300/80 tracking-wider font-mono uppercase">
                      {skill.category}
                    </span>
                  </div>
                </div>
                <div className="text-xs font-mono font-bold text-fuchsia-400 bg-fuchsia-950/20 px-2 py-0.5 rounded border border-fuchsia-500/10">
                  {skill.proficiency}%
                </div>
              </div>

              {/* Progress Bar Container */}
              <div className="space-y-1.5">
                <div className="w-full h-1.5 bg-violet-950/50 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: index * 0.05 }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(to right, ${skill.color === '#000000' ? '#8b5cf6' : skill.color}, #d946ef)`,
                      boxShadow: `0 0 10px ${skill.color === '#000000' ? 'rgba(139, 92, 246, 0.4)' : skill.color + '40'}`
                    }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono">
                  <span>Beginner</span>
                  <span>Advanced</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
