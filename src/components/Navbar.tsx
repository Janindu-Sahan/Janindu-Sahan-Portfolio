import { useState, useEffect } from 'react';
import { Menu, Moon, Snowflake, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
];

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  christmasOn: boolean;
  /** Omitted when the visitor prefers reduced motion, which hides the button */
  onToggleChristmas?: () => void;
}

export function Navbar({ isDark, onToggleTheme, christmasOn, onToggleChristmas }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-zinc-950/85 backdrop-blur-xl border-b border-gray-100 dark:border-border-gray/80 py-3.5 shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-8">
        <a
          href="#hero"
          className="font-outfit font-black text-lg tracking-tight text-black dark:text-white whitespace-nowrap shrink-0 hover:text-accent-hover dark:hover:text-accent-light transition-colors"
        >
          Janindu Sahan
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-gray-600 dark:text-zinc-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-black dark:hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-accent dark:after:bg-accent-light hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {onToggleChristmas && (
            <button
              type="button"
              onClick={onToggleChristmas}
              aria-label="Christmas mode"
              aria-pressed={christmasOn}
              title={christmasOn ? 'Turn off Christmas mode' : 'Turn on Christmas mode'}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-xs ${
                christmasOn
                  ? 'border-accent bg-accent text-white hover:bg-accent-hover'
                  : 'border-gray-200 dark:border-border-gray bg-white/90 dark:bg-dark-surface text-gray-700 dark:text-zinc-200 hover:border-accent-hover dark:hover:border-accent-light'
              }`}
            >
              <Snowflake size={18} aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 rounded-full border border-gray-200 dark:border-border-gray bg-white/90 dark:bg-dark-surface flex items-center justify-center text-gray-700 dark:text-zinc-200 hover:border-accent-hover dark:hover:border-accent-light transition-colors cursor-pointer shrink-0 shadow-xs"
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <a
            href="#contact"
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-black dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-wider hover:bg-accent-hover dark:hover:bg-accent-hover dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-full border border-gray-200 dark:border-border-gray bg-white/90 dark:bg-dark-surface flex items-center justify-center text-gray-900 dark:text-zinc-100 hover:border-accent-light transition-colors"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-3 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain p-5 rounded-3xl bg-white/95 dark:bg-dark-surface/95 backdrop-blur-xl border border-gray-100 dark:border-border-gray shadow-2xl"
          >
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-3 rounded-xl text-sm font-semibold text-gray-800 dark:text-zinc-200 hover:bg-accent/5 dark:hover:bg-accent/20 hover:text-accent-hover dark:hover:text-accent-light transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 py-3 px-4 rounded-xl bg-black dark:bg-white text-white dark:text-black text-center text-xs font-bold uppercase tracking-wider hover:bg-accent-hover dark:hover:bg-accent-hover dark:hover:text-white transition-colors"
              >
                Let&apos;s Talk
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
