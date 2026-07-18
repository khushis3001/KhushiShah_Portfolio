import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Mail, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { ContactMessage } from '../types';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = 'Full name is required';
    if (!formState.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      newErrors.email = 'Please provide a valid email';
    }
    if (!formState.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formState.message.trim()) {
      newErrors.message = 'Please write a message';
    } else if (formState.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate server communication latency
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Store locally just for demo workspace integrity
      const messages: ContactMessage[] = JSON.parse(localStorage.getItem('khushi_messages') || '[]');
      const newMessage: ContactMessage = {
        ...formState,
        timestamp: new Date().toISOString()
      };
      messages.push(newMessage);
      localStorage.setItem('khushi_messages', JSON.stringify(messages));

      // Reset form
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 px-4 overflow-hidden">
      {/* Background glow spot */}
      <div className="absolute bottom-1/4 right-1/4 w-[280px] h-[280px] rounded-full bg-violet-600/15 glow-spot" />
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-fuchsia-600/10 glow-spot animate-pulse" />

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full glass-panel-light text-xs font-semibold text-violet-300 border border-violet-500/20 mb-3"
          >
            Connect
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-black tracking-tighter uppercase"
          >
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Me</span>
          </motion.h2>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left panel: Info & Social interactions */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between glass-panel rounded-2xl p-6 md:p-8 border-violet-500/10 shadow-xl"
          >
            <div>
              <h3 className="font-display font-black text-2xl text-white mb-4">
                Let's Craft Something Stellar!
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed mb-8">
                Whether you want to discuss full-stack developer roles, open-source initiatives, 
                collaboration in club events (Dev Infinity & Code Vimarsh), or advanced prompt engineering 
                architectures—feel free to drop a message!
              </p>

              {/* Direct Info list with COPY capabilities */}
              <div className="space-y-4 mb-8">
                {/* Email item */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-violet-950/20 border border-violet-500/10 group hover:border-violet-500/30 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-violet-900/30 text-violet-400">
                      <Mail size={16} />
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 block font-mono">EMAIL ME</span>
                      <span className="text-xs md:text-sm font-semibold text-gray-200">
                        khushishahshah96@gmail.com
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('khushishahshah96@gmail.com', 'email')}
                    className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedType === 'email' ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  </button>
                </div>

                {/* Institution item */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-fuchsia-950/20 border border-fuchsia-500/10 hover:border-fuchsia-500/25 transition-all">
                  <div className="p-2.5 rounded-lg bg-fuchsia-900/30 text-fuchsia-400">
                    <Github size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-mono">INSTITUTE</span>
                    <span className="text-xs md:text-sm font-semibold text-gray-200">
                      MSU Baroda, Computer Science Dept
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Social Tray buttons */}
            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 font-mono mb-3.5">
                Around The Digital Web
              </h4>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/khushishahshah96"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[120px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-gray-200 hover:text-white glass-panel-light hover:bg-white/5 border border-white/5 hover:border-violet-500/30 transition-all duration-300"
                >
                  <Github size={14} />
                  GitHub
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[120px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-gray-200 hover:text-white glass-panel-light hover:bg-white/5 border border-white/5 hover:border-violet-500/30 transition-all duration-300"
                >
                  <Linkedin size={14} />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right panel: Modern glassy contact form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 relative glass-panel rounded-2xl p-6 md:p-8 border-violet-500/10 shadow-xl"
          >
            {/* Form submission overlay success container */}
            <AnimatePresence>
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-indigo-950/95 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center p-6 text-center z-20"
                >
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 mb-6 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                  >
                    <CheckCircle2 size={32} />
                  </motion.div>
                  <h3 className="font-display font-black text-2xl text-white mb-2">
                    Message Dispatched Successfully!
                  </h3>
                  <p className="text-xs md:text-sm text-gray-300 max-w-sm leading-relaxed mb-6">
                    Thank you so much for reaching out, Khushi will review your message and reply via email shortly!
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-5 py-2.5 text-xs font-bold font-display rounded-xl text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 cursor-pointer shadow-lg transition-all"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Core Form Element */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono tracking-widest uppercase font-bold text-gray-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className={`w-full px-4 py-3 text-sm bg-violet-950/20 border rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all ${
                      errors.name ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/5 focus:border-violet-500'
                    }`}
                    placeholder="Khushi Shah"
                  />
                  {errors.name && (
                    <span className="text-[10px] text-rose-400 font-mono flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono tracking-widest uppercase font-bold text-gray-300">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className={`w-full px-4 py-3 text-sm bg-violet-950/20 border rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all ${
                      errors.email ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/5 focus:border-violet-500'
                    }`}
                    placeholder="khushi@domain.com"
                  />
                  {errors.email && (
                    <span className="text-[10px] text-rose-400 font-mono flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono tracking-widest uppercase font-bold text-gray-300">
                  Subject Title
                </label>
                <input
                  type="text"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className={`w-full px-4 py-3 text-sm bg-violet-950/20 border rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all ${
                    errors.subject ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/5 focus:border-violet-500'
                  }`}
                  placeholder="Inquiry / Club Collaboration Opportunities"
                />
                {errors.subject && (
                  <span className="text-[10px] text-rose-400 font-mono flex items-center gap-1">
                    <AlertCircle size={10} /> {errors.subject}
                  </span>
                )}
              </div>

              {/* Message Box */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono tracking-widest uppercase font-bold text-gray-300">
                  Message Details
                </label>
                <textarea
                  value={formState.message}
                  rows={4}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className={`w-full px-4 py-3 text-sm bg-violet-950/20 border rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all resize-none ${
                    errors.message ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/5 focus:border-violet-500'
                  }`}
                  placeholder="Hey Khushi, loved your portfolio..."
                />
                {errors.message && (
                  <span className="text-[10px] text-rose-400 font-mono flex items-center gap-1">
                    <AlertCircle size={10} /> {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Trigger Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 text-xs font-semibold tracking-wider uppercase font-display text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl hover:from-violet-500 hover:to-fuchsia-500 hover:shadow-[0_4px_15px_rgba(168,85,247,0.4)] transition-all duration-300 disabled:opacity-50 cursor-pointer border border-violet-400/30"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Transmitting Data...</span>
                  </>
                ) : (
                  <>
                    <Send size={13} />
                    <span>Transmit Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
