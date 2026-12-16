import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { FloatingDock } from './components/FloatingDock';
import { KishuChat } from './components/KishuChat';
import { CursorFollower } from './components/CursorFollower';
import { ChristmasEffects } from './components/ChristmasEffects';
import { useChristmasMode } from './hooks/useChristmasMode';
import { SOCIAL_LINKS } from './data/portfolioData';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      return localStorage.getItem('theme-choice') !== 'light';
    } catch {
      return true;
    }
  });

  const christmas = useChristmasMode();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Saved only on a click, so the default is never mistaken for a visitor's choice
  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    try {
      localStorage.setItem('theme-choice', next ? 'dark' : 'light');
    } catch {
      // Ignore storage write failures in restricted environments
    }
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let teardown = () => {};

    const initializeMotion = async () => {
      const [gsapModule, scrollTriggerModule, lenisModule] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('lenis'),
      ]);
      if (cancelled) return;

      const gsap = gsapModule.gsap;
      const { ScrollTrigger } = scrollTriggerModule;
      const Lenis = lenisModule.default;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1,
        easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
        smoothWheel: true,
        wheelMultiplier: 0.9,
        anchors: { offset: -80 },
      });

      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);

      const revealContext = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]').forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: { trigger: element, start: 'top 88%', once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-gsap-stagger]').forEach((container) => {
          const items = container.querySelectorAll<HTMLElement>('[data-gsap-item]');
          if (!items.length) return;

          gsap.fromTo(
            items,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.09,
              ease: 'power2.out',
              scrollTrigger: { trigger: container, start: 'top 84%', once: true },
            },
          );
        });
      });

      ScrollTrigger.refresh();
      teardown = () => {
        revealContext.revert();
        lenis.off('scroll', ScrollTrigger.update);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };

    void initializeMotion().catch((error: unknown) => {
      console.error('Unable to initialize smooth scrolling and scroll animations.', error);
    });

    return () => {
      cancelled = true;
      teardown();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full min-h-screen bg-white dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 overflow-x-clip transition-colors duration-300">
        {christmas.active && <ChristmasEffects isDark={isDark} />}

        <Navbar
          isDark={isDark}
          onToggleTheme={toggleTheme}
          christmasOn={christmas.enabled}
          onToggleChristmas={christmas.available ? christmas.toggle : undefined}
        />

        <main className="relative z-10 flex flex-col items-center w-full">
          <Hero />
          <About />
          <Skills />
          <Services />

          <div className="w-full relative bg-gray-50/70 dark:bg-dark-surface/50 border-y border-gray-100 dark:border-border-gray/80 transition-colors duration-300">
            <Projects />
          </div>

          <Experience />
          <Education />

          <div className="xmas-see-through w-full relative border-t border-gray-100 dark:border-border-gray/80 bg-white dark:bg-zinc-950 transition-colors duration-300">
            <Contact />
          </div>
        </main>

        <FloatingDock />
        <KishuChat />
        <CursorFollower />

        <footer className="xmas-see-through relative z-10 py-12 px-6 flex flex-col items-center gap-4 border-t border-gray-200 dark:border-border-gray bg-white dark:bg-zinc-950 transition-colors duration-300">
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-zinc-400">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent-hover dark:hover:text-accent-light transition-colors"
            >
              GitHub
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent-hover dark:hover:text-accent-light transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent-hover dark:hover:text-accent-light transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={SOCIAL_LINKS.email}
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent-hover dark:hover:text-accent-light transition-colors"
            >
              Email
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent-hover dark:hover:text-accent-light transition-colors"
            >
              Instagram
            </a>
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent-hover dark:hover:text-accent-light transition-colors"
            >
              Facebook
            </a>
          </div>
          <p className="text-xs tracking-widest font-bold text-gray-400 dark:text-zinc-500 uppercase text-center">
            &copy; {new Date().getFullYear()} Janindu Sahan. All rights reserved.
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}
