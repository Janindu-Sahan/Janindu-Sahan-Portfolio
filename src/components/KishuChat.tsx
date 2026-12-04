import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Bot, Send, X } from 'lucide-react';
import { BOT_AVATAR_URL, JANINDU_FAQ } from '../data/portfolioData';

interface Message {
  sender: 'bot' | 'user';
  text: string;
}

const QUICK_PROMPTS: Array<{ key: keyof typeof JANINDU_FAQ; label: string; prompt: string }> = [
  { key: 'janindu', label: 'About Janindu', prompt: 'Tell me about Janindu Sahan.' },
  { key: 'assistance', label: "Janindu's Assistance", prompt: 'How can Janindu assist me?' },
  { key: 'skills', label: 'Skills Setup', prompt: 'Tell me about your tech stack and skills.' },
  { key: 'experience', label: 'Experience', prompt: 'Tell me about your work experience.' },
  { key: 'education', label: 'Education', prompt: 'Where did you study?' },
  { key: 'contact', label: 'Contact Info', prompt: 'How can I contact you?' },
];

export function KishuChat() {
  const [open, setOpen] = useState(false);
  const [showButton, setShowButton] = useState(true);
  const [avatarError, setAvatarError] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: "Hi! I am Janindu AI. Would you like to know more about Janindu Sahan or how he can assist with your next software or AI project?",
    },
  ]);

  const { scrollY } = useScroll();
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (!open && latest > prev && latest > 150) {
      setShowButton(false);
    } else {
      setShowButton(true);
    }
  });

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const replyWithKey = (key: keyof typeof JANINDU_FAQ) => {
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { sender: 'bot', text: JANINDU_FAQ[key] }]);
    }, 350);
  };

  const handleQuickPrompt = (item: (typeof QUICK_PROMPTS)[number]) => {
    setMessages((prev) => [...prev, { sender: 'user', text: item.prompt }]);
    replyWithKey(item.key);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { sender: 'user', text: trimmed }]);
    setInput('');

    const q = trimmed.toLowerCase();
    if (q.includes('assist') || q.includes('help') || q.includes('service')) {
      replyWithKey('assistance');
    } else if (q.includes('janindu') || q.includes('who')) {
      replyWithKey('janindu');
    } else if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('react')) {
      replyWithKey('skills');
    } else if (q.includes('contact') || q.includes('email') || q.includes('whatsapp') || q.includes('phone')) {
      replyWithKey('contact');
    } else if (q.includes('education') || q.includes('study') || q.includes('degree') || q.includes('university')) {
      replyWithKey('education');
    } else if (q.includes('experience') || q.includes('work') || q.includes('job') || q.includes('project')) {
      replyWithKey('experience');
    } else if (q === 'hi' || q === 'hello' || q === 'hey') {
      window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: 'Hello! Ask me about Janindu, his skills, education, experience, or how to get in touch.',
          },
        ]);
      }, 300);
    } else {
      replyWithKey('default');
    }
  };

  return (
    <>
      <AnimatePresence>
        {!open && showButton && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 lg:bottom-28 lg:right-10 z-50 bg-black text-white text-[11px] px-3.5 py-1.5 rounded-xl shadow-xl border border-border-gray pointer-events-none whitespace-nowrap font-medium tracking-wide uppercase hidden sm:block"
          >
            Ask Anything
            <div className="absolute -bottom-1 right-5 w-2.5 h-2.5 bg-black border-r border-b border-border-gray rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close Janindu AI assistant' : 'Open Janindu AI assistant'}
        animate={showButton || open ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.85 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-50 w-14 h-14 bg-black text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform overflow-hidden border-2 border-black cursor-pointer"
      >
        {!avatarError ? (
          <img
            src={BOT_AVATAR_URL}
            alt="Janindu AI Avatar"
            referrerPolicy="no-referrer"
            onError={() => setAvatarError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <Bot size={24} />
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-4 right-4 sm:bottom-24 sm:right-6 lg:bottom-28 lg:right-10 z-[110] w-[calc(100vw-2rem)] max-w-sm max-h-[calc(100dvh-2rem)] rounded-3xl bg-white dark:bg-dark-surface border border-gray-200 dark:border-border-gray shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="bg-black text-white px-5 py-4 flex items-center justify-between border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-900 border border-gray-700 flex items-center justify-center shrink-0">
                  {!avatarError ? (
                    <img
                      src={BOT_AVATAR_URL}
                      alt="Janindu AI"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Bot size={18} />
                  )}
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">Janindu AI</div>
                  <div className="text-[11px] text-gray-400">Portfolio Guide</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="text-gray-300 hover:text-white transition-colors p-1 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="h-72 min-h-0 p-4 overflow-y-auto overscroll-contain space-y-3.5 bg-gray-50 dark:bg-zinc-950 flex flex-col custom-scrollbar">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex items-end gap-2 ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-full overflow-hidden border border-gray-200 dark:border-border-gray bg-white dark:bg-dark-surface shrink-0 flex items-center justify-center">
                      {!avatarError ? (
                        <img
                          src={BOT_AVATAR_URL}
                          alt="Janindu Bot"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Bot size={14} className="text-gray-700 dark:text-zinc-300" />
                      )}
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] px-3.5 py-2.5 text-sm rounded-2xl whitespace-pre-line leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-black dark:bg-accent text-white rounded-br-none'
                        : 'bg-white dark:bg-dark-surface text-gray-900 dark:text-zinc-100 border border-gray-200 dark:border-border-gray shadow-xs rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} className="h-1" />
            </div>

            <div className="px-3 py-2.5 bg-white dark:bg-dark-surface border-t border-gray-100 dark:border-border-gray flex gap-2 overflow-x-auto hide-scrollbar">
              {QUICK_PROMPTS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleQuickPrompt(item)}
                  className="px-3 py-1.5 text-xs bg-gray-100 dark:bg-dark-surface hover:bg-accent/5 dark:hover:bg-accent/20 hover:text-accent-hover dark:hover:text-accent-light text-gray-700 dark:text-zinc-300 rounded-lg font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white dark:bg-dark-surface border-t border-gray-100 dark:border-border-gray flex gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Janindu..."
                className="flex-1 bg-gray-100 dark:bg-dark-surface text-sm rounded-full px-4 py-2 text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-accent/30"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="w-10 h-10 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center shrink-0 disabled:opacity-40 hover:bg-accent-hover dark:hover:bg-accent-hover dark:hover:text-white transition-colors cursor-pointer"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
