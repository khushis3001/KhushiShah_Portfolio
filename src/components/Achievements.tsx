import { motion } from 'motion/react';
import { ACHIEVEMENTS_DATA } from '../data';
import { Trophy, Calendar, Sparkles, Medal } from 'lucide-react';

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 px-4 overflow-hidden">
      {/* Background glow spot */}
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] rounded-full bg-fuchsia-600/10 glow-spot" />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full glass-panel-light text-xs font-semibold text-violet-300 border border-violet-500/20 mb-3"
          >
            Milestones
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-black tracking-tighter uppercase"
          >
            Honors & <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Achievements</span>
          </motion.h2>
        </div>

        {/* Timeline Look with Glassy Cards */}
        <div className="relative flex flex-col gap-6 md:gap-8">
          {ACHIEVEMENTS_DATA.map((ach, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-stretch gap-4 md:gap-6 ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Visual Connector Line / Date spacer on wide screens */}
                <div className="hidden md:flex md:w-1/3 flex-col justify-center items-end text-right">
                  {!isEven && (
                    <div className="flex flex-col items-start text-left pl-6">
                      <span className="text-xs font-mono font-bold text-violet-400 tracking-wider flex items-center gap-1.5 bg-violet-950/30 px-3 py-1 rounded-full border border-violet-500/15">
                        <Calendar size={11} />
                        {ach.date}
                      </span>
                    </div>
                  )}
                  {isEven && (
                    <div className="flex flex-col items-end text-right pr-6">
                      <span className="text-xs font-mono font-bold text-fuchsia-400 tracking-wider flex items-center gap-1.5 bg-fuchsia-950/30 px-3 py-1 rounded-full border border-fuchsia-500/15">
                        <Calendar size={11} />
                        {ach.date}
                      </span>
                    </div>
                  )}
                </div>

                {/* Main Node Bullet Indicator (Visible on desktop) */}
                <div className="hidden md:flex flex-col items-center relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center border border-violet-400/30 shadow-[0_0_15px_rgba(168,85,247,0.4)] z-10 group-hover:scale-110">
                    <Trophy size={16} className="text-white" />
                  </div>
                  {index < ACHIEVEMENTS_DATA.length - 1 && (
                    <div className="w-0.5 grow bg-gradient-to-b from-violet-500/30 to-fuchsia-500/30 absolute top-10 bottom-0" />
                  )}
                </div>

                {/* Glassy Card Panel */}
                <div className="flex-1 glass-panel glass-card-hover rounded-2xl p-5 md:p-6 border-violet-500/10 group shadow-xl">
                  {/* Mobile header (calendar badge) */}
                  <div className="flex items-center justify-between gap-2 mb-3 md:hidden">
                    <span className="text-[10px] font-mono font-bold text-fuchsia-400 tracking-wider flex items-center gap-1.5 bg-fuchsia-950/20 px-2.5 py-0.5 rounded-full border border-fuchsia-500/10">
                      <Calendar size={10} />
                      {ach.date}
                    </span>
                    <span className="text-[10px] font-semibold text-violet-300 font-mono uppercase bg-violet-950/40 px-2.5 py-0.5 rounded border border-violet-500/20">
                      {ach.badge}
                    </span>
                  </div>

                  {/* Header content desktop */}
                  <div className="flex justify-between items-start mb-2.5">
                    <div>
                      <h3 className="font-display font-black text-lg md:text-xl text-gray-100 group-hover:text-fuchsia-300 transition-colors">
                        {ach.title}
                      </h3>
                      <p className="text-xs font-semibold text-violet-400 mt-0.5">
                        {ach.subtitle}
                      </p>
                    </div>
                    {/* Badge Pill desktop */}
                    <span className="hidden md:inline-block text-[10px] font-mono font-bold text-violet-300 uppercase bg-violet-950/40 px-3 py-1 rounded-full border border-violet-500/20 shadow-inner">
                      {ach.badge}
                    </span>
                  </div>

                  {/* Description text */}
                  <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-sans">
                    {ach.description}
                  </p>

                  {/* Little decoration line */}
                  <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full mt-4 group-hover:w-20 transition-all duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
