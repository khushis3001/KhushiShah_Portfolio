import { motion } from 'motion/react';
import { EXPERIENCE_DATA } from '../data';
import { Calendar, Users, Award, Shield, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4 overflow-hidden">
      {/* Background glow spot */}
      <div className="absolute top-1/4 right-1/4 w-[320px] h-[320px] rounded-full bg-violet-600/10 glow-spot" />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full glass-panel-light text-xs font-semibold text-violet-300 border border-violet-500/20 mb-3"
          >
            Leadership & Leadership Roles
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-black tracking-tighter uppercase"
          >
            Leadership <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Experience</span>
          </motion.h2>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l border-violet-500/25 ml-4 md:ml-12 pl-8 md:pl-12 space-y-12">
          
          {EXPERIENCE_DATA.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Timeline Indicator Ring */}
              <div className="absolute -left-[45px] md:-left-[61px] top-1.5 w-8 h-8 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center border border-violet-400/30 shadow-[0_0_12px_rgba(168,85,247,0.5)] z-20 group-hover:scale-110 transition-transform duration-300">
                {exp.role === 'Club President' ? (
                  <Shield size={14} className="text-white" />
                ) : (
                  <Users size={14} className="text-white" />
                )}
              </div>

              {/* Glowing background highlight on active */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-violet-600/10 to-fuchsia-600/10 opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />

              {/* Glass Card */}
              <div className="relative glass-panel rounded-2xl p-6 md:p-8 border-violet-500/10 group-hover:border-violet-500/30 transition-all duration-300 shadow-xl">
                
                {/* Header Information */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
                  <div>
                    <h3 className="font-display font-black text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-fuchsia-200 to-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-violet-400/90 mt-1">
                      {exp.organization}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/40 border border-violet-500/20 text-xs font-mono text-violet-300 self-start md:self-center">
                    <Calendar size={12} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Key Bullet points */}
                <ul className="space-y-3.5 mb-6 text-sm text-gray-300/90 font-sans">
                  {exp.details.map((detail, dIndex) => (
                    <li key={dIndex} className="flex gap-3">
                      <CheckCircle2 size={15} className="text-fuchsia-400 mt-1 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Tagged Skills Badges */}
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-gray-400 font-mono font-bold mb-3">
                    Skills Enhanced & Demonstrated
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.skillsUsed.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-semibold text-fuchsia-300/90 px-3 py-1 rounded-lg bg-fuchsia-950/20 border border-fuchsia-500/10 hover:border-fuchsia-500/35 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
