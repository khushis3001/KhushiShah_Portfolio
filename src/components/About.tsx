import { motion } from 'motion/react';
import { BookOpen, Award, Code, BrainCircuit, Heart, School } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <School className="text-violet-400" size={20} />,
      title: 'Academic Focus',
      description: 'Second-year Computer Science Engineering student at Maharaja Sayajirao University Of Baroda. Delving deep into Algorithms, Data Structures, and Software Engineering.'
    },
    {
      icon: <BrainCircuit className="text-fuchsia-400" size={20} />,
      title: 'Prompt Engineering',
      description: 'Experimenting with advanced LLM prompt architecture, multi-agent frameworks, system directives, and orchestrating interactions with generative model engines.'
    },
    {
      icon: <Code className="text-violet-400" size={20} />,
      title: 'Full-Stack Development',
      description: 'Building modular applications using the React ecosystem, Node.js services, SQL databases, and crafting responsive UI systems structured with clean CSS/Tailwind.'
    },
    {
      icon: <Heart className="text-rose-400" size={20} />,
      title: 'UI/UX Craftsmanship',
      description: 'Obsessed with fluid micro-animations, glassmorphism, responsive visual structure, typography pairings, and layouts that prioritize clear, simple interactive workflows.'
    }
  ];

  return (
    <section id="about" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-indigo-600/10 glow-spot" />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full glass-panel-light text-xs font-semibold text-violet-300 border border-violet-500/20 mb-3"
          >
            Academic & Vision
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-black tracking-tighter uppercase"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Me</span>
          </motion.h2>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Detailed Paragraph Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-panel rounded-2xl p-6 md:p-8 flex flex-col justify-center border-violet-500/15"
          >
            <h3 className="font-display font-bold text-xl text-white mb-4">
              Building Web Systems & Refining Prompt Architecture
            </h3>
            
            <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-4">
              I am <span className="text-violet-300 font-semibold">Khushi Shah</span>, currently a 
              second-year Computer Science Engineering student at the renowned{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-fuchsia-300 font-semibold">
                Maharaja Sayajirao University Of Baroda (MSU Baroda)
              </span>
              . Guided by a passion for clean visual structures and logic, my journey ranges from 
              algorithmic systems to crafting interactive web platforms.
            </p>

            <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-4">
              I love engineering the space where humans, browsers, and artificial intelligence meet. 
              As a full-stack enthusiast, I strive to make web pages that feel alive, using 
              glassmorphism, clean layouts, and reactive micro-interactions. My experience as a club 
              leader has trained me to collaborate, manage teams, and turn complex requirements into 
              polished user applications.
            </p>

            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              When I'm not writing React components or optimizing SQL statements, I design detailed, 
              persona-driven prompts for LLMs—leveraging strict context templates like PTCF to make 
              AI systems behave as production-ready coding copilots.
            </p>
          </motion.div>

          {/* Core Values / Interest Bento Panel */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {values.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel glass-card-hover rounded-xl p-4 md:p-5 flex gap-4 border-violet-500/10"
              >
                <div className="p-3 rounded-lg bg-violet-950/40 border border-violet-500/20 h-fit self-start">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-gray-100 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
