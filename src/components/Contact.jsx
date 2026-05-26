import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Terminal, ShieldCheck, Mail, Radio } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = ({ theme }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [activeField, setActiveField] = useState(null);
  const [terminalLogs, setTerminalLogs] = useState([
    'SYSTEM: Contact portal ready. Awaiting your message...',
    'STATUS: Secure connection active.'
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  const terminalEndRef = useRef(null);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs]);

  const addLog = (message) => {
    setTerminalLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  const handleFocus = (fieldName) => {
    setActiveField(fieldName);
    const friendlyNames = {
      sender_name: 'Name Field',
      sender_email: 'Email Field',
      payload_body: 'Message Field'
    };
    addLog(`SYSTEM: Focus set to [${friendlyNames[fieldName] || fieldName}].`);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (Math.random() < 0.25) {
      addLog(`STATUS: Typing into [${name}] field...`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setTerminalLogs([]); // Clear logs for transmission logs

    // Start EmailJS sending promise in the background
    const emailPromise = emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
      {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_name: 'Siri Bhargavi',
        to_email: 'siribhargavi97@gmail.com', // Direct recipient fallback!
        reply_to: formData.email,
        // Fallbacks for different common template variables:
        to: 'siribhargavi97@gmail.com',
        recipient: 'siribhargavi97@gmail.com',
        email: 'siribhargavi97@gmail.com',
        'siribhargavi97@gmail.com': 'siribhargavi97@gmail.com', // Extra fallback in case they entered {{siribhargavi97@gmail.com}} as a variable name!
        
        // Message body fallbacks (covers any placeholder in your dashboard like {{description}}, {{message_body}}, etc.):
        description: formData.message,
        message_body: formData.message,
        message_html: formData.message,
        notes: formData.message,
        text: formData.message,
        content: formData.message,
        body: formData.message,
        comments: formData.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''
    );
    
    const transmissionSequence = [
      { delay: 100, log: 'INITIATING MESSAGE TRANSMISSION SEQUENCE...' },
      { delay: 400, log: 'ESTABLISHING SECURE GATEWAY TO MAIL SERVER...' },
      { delay: 800, log: 'RESOLVING SOCKET GATEWAY TO SIRI_BHARGHAVI INBOX...' },
      { delay: 1200, log: 'VALIDATING INPUT DATA SCHEMAS...' },
      { delay: 1600, log: `SENDING MESSAGE [FROM: ${formData.email}]...` },
    ];

    for (const step of transmissionSequence) {
      await new Promise(resolve => setTimeout(resolve, step.delay - (transmissionSequence[transmissionSequence.indexOf(step) - 1]?.delay || 0)));
      setTerminalLogs(prev => [...prev, `[COMMS] ${step.log}`]);
    }

    try {
      // Await the real email sending promise to finish
      await emailPromise;
      
      const successSequence = [
        { delay: 100, log: 'MESSAGE RECEIVED. VERIFYING DELIVERY CONFIRMATION...' },
        { delay: 400, log: 'CONFIRMATION MATCHED: TRANSACTION STABLE.' },
        { delay: 800, log: `SUCCESS: MESSAGE SUCCESSFULLY DELIVERED TO SIRI BHARGHAVI.` },
        { delay: 1200, log: 'SESSION COMPLETED. THANK YOU FOR REACHING OUT!' }
      ];

      for (const step of successSequence) {
        await new Promise(resolve => setTimeout(resolve, step.delay - (successSequence[successSequence.indexOf(step) - 1]?.delay || 0)));
        setTerminalLogs(prev => [...prev, `[COMMS] ${step.log}`]);
      }

      setSubmitting(false);
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setSuccess(false);
        setTerminalLogs([
          'SYSTEM: Contact portal ready. Awaiting your message...',
          'STATUS: Secure connection active.'
        ]);
      }, 6000);

    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitting(false);
      setErrorMessage(error?.text || 'Failed to connect to email gateway. Please ensure your .env variables are loaded and correct.');
      
      setTimeout(() => {
        setErrorMessage('');
      }, 8500);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-cyber-dark transition-colors duration-300">
      {/* Visual background elements */}
      <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] rounded-full bg-orange-500/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/4 right-1/3 w-[350px] h-[350px] rounded-full bg-orange-500/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/5">
            <Mail className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-orange-500 font-semibold">
              Get in Touch
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-slate-800 dark:text-white">
            Contact <span className="text-orange-500 glow-text-cyan">Portal</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-sans">
            Send me a message or an invitation to discuss opportunities and collaborations.
          </p>
        </div>

        {/* Form Row */}
        <div className="max-w-2xl mx-auto w-full">
          <div className="glass-panel bg-white dark:bg-[#0c0c16]/55 border border-slate-200 dark:border-white/10 rounded-2xl p-8 text-left space-y-6 relative overflow-hidden shadow-sm">
            
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 flex items-start gap-3 mb-4"
                >
                  <ShieldCheck className="w-5 h-5 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1 text-left">
                    <span className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider font-mono">Message Sent</span>
                    <p className="text-slate-500 dark:text-slate-400 font-sans">Your message has been sent successfully. Siri Bhargavi will review it and reply soon.</p>
                  </div>
                </motion.div>
              )}

              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-start gap-3 mb-4"
                >
                  <span className="w-5 h-5 text-red-500 dark:text-red-400 shrink-0 font-bold font-mono text-center flex items-center justify-center border border-red-500/30 rounded-full text-xs">!</span>
                  <div className="text-xs space-y-1 text-left">
                    <span className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider font-mono">Send Failed</span>
                    <p className="text-slate-500 dark:text-slate-400 font-sans">{errorMessage}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-2 relative">
                <label className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Sender.Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onFocus={() => handleFocus('sender_name')}
                  onChange={handleInputChange}
                  placeholder="Enter your name..."
                  className="w-full bg-slate-50 dark:bg-cyber-dark/80 px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:shadow-[0_0_12px_rgba(249,115,22,0.15)] transition-all font-sans"
                />
              </div>

              {/* Email */}
              <div className="space-y-2 relative">
                <label className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Sender.Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onFocus={() => handleFocus('sender_email')}
                  onChange={handleInputChange}
                  placeholder="Enter your email..."
                  className="w-full bg-slate-50 dark:bg-cyber-dark/80 px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:shadow-[0_0_12px_rgba(249,115,22,0.15)] transition-all font-sans"
                />
              </div>

              {/* Message */}
              <div className="space-y-2 relative">
                <label className="block font-mono text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onFocus={() => handleFocus('payload_body')}
                  onChange={handleInputChange}
                  placeholder="Type your message details..."
                  className="w-full bg-slate-50 dark:bg-cyber-dark/80 px-4 py-3 rounded-xl border border-slate-200 dark:border-white/5 text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:shadow-[0_0_12px_rgba(249,115,22,0.15)] transition-all resize-none font-sans"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={submitting}
                className={`w-full relative group overflow-hidden py-4 rounded-xl font-mono text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 border transition-all duration-300 shadow-lg ${
                  submitting
                    ? 'bg-slate-200 dark:bg-cyber-dark border-slate-300 dark:border-white/10 text-slate-400 cursor-not-allowed shadow-none'
                    : 'bg-orange-500 border-orange-500 text-white hover:bg-orange-600 hover:border-orange-600 shadow-orange-500/10 hover:shadow-orange-500/20 cursor-pointer'
                }`}
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-slate-400 border-t-white animate-spin"></span>
                    SENDING MESSAGE...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-white" />
                    SEND
                  </>
                )}
              </button>
            </form>
            
            {/* Direct links tray */}
            <div className="bg-slate-50 dark:bg-cyber-dark/40 px-6 py-4 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-slate-400 dark:text-slate-500 mt-6 rounded-xl">
              <span className="uppercase tracking-widest">Direct contact links:</span>
              <div className="flex items-center gap-4">
                <a
                  href="mailto:siribhargavi97@gmail.com"
                  className="p-2 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-orange-500/30 text-slate-500 dark:text-slate-400 hover:text-orange-500 hover:bg-orange-500/5 transition-all flex items-center justify-center shadow-sm"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com/in/siribhargavi"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-orange-500/30 text-slate-500 dark:text-slate-400 hover:text-orange-500 hover:bg-orange-500/5 transition-all flex items-center justify-center shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a
                  href="https://github.com/siribhargavi-t"
                  target="_blank" 
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-orange-500/30 text-slate-500 dark:text-slate-400 hover:text-orange-500 hover:bg-orange-500/5 transition-all flex items-center justify-center shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
