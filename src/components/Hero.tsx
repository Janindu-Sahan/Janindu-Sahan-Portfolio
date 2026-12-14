import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { HERO_PORTRAIT_URL } from '../data/portfolioData';

export function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const textScale = useTransform(scrollYProgress, [0, 1], [1, 4.5]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <section ref={containerRef} id="hero" className="relative w-full h-[160dvh]">
      <div className="xmas-see-through sticky top-0 h-[100dvh] w-full flex flex-col justify-center items-center overflow-hidden bg-white dark:bg-zinc-950 transition-colors duration-300 pb-10 sm:pb-0">
        <div className="absolute -top-[10%] -left-[10%] w-[500px] h-[500px] rounded-full border border-accent/10 dark:border-accent-light/15 pointer-events-none opacity-60" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[800px] h-[800px] rounded-full border border-accent/10 dark:border-accent-light/15 pointer-events-none opacity-60" />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025] dark:opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(currentColor 0.75px, transparent 0.75px)',
            backgroundSize: '18px 18px',
          }}
        />

        <motion.div
          style={{ scale: textScale, opacity: textOpacity }}
          className="absolute top-[28%] sm:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex flex-col justify-center items-center pointer-events-none z-0 px-4 will-change-transform"
        >
          <motion.h1
            initial={{ y: 60, opacity: 0, filter: 'blur(10px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="huge-text font-black text-black dark:text-white select-none flex flex-col items-center text-center transition-colors duration-300"
          >
            <span>JANINDU</span>
            <span>SAHAN</span>
          </motion.h1>
        </motion.div>

        <motion.div
          style={{ scale: imageScale, y: imageY }}
          className="relative z-10 w-[94%] max-w-[540px] sm:max-w-[720px] md:max-w-[880px] lg:max-w-[1040px] mx-auto flex justify-center will-change-transform"
        >
          {!imgError ? (
            <motion.img
              initial={{ y: 50, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              src={HERO_PORTRAIT_URL}
              alt="Janindu Sahan - Studio Portrait"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-auto max-h-[54dvh] sm:max-h-[76dvh] object-contain mx-auto drop-shadow-[0_24px_48px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)] hover:scale-[1.02] transition-transform duration-500 cursor-pointer"
            />
          ) : (
            <div className="w-full aspect-[3/4] rounded-[2rem] bg-gradient-to-br from-gray-100 to-accent/5 dark:from-dark-surface dark:to-accent/20 border border-gray-200 dark:border-border-gray flex flex-col items-center justify-center p-8 text-center">
              <span className="font-outfit text-5xl font-black text-black dark:text-white">JS</span>
              <span className="mt-2 text-xs uppercase tracking-widest text-gray-500 dark:text-zinc-400">
                Janindu Sahan
              </span>
            </div>
          )}
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          className="absolute bottom-6 sm:bottom-8 flex flex-col items-center gap-2 z-20 group"
        >
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-gray-400 dark:text-zinc-500 group-hover:text-accent-hover dark:group-hover:text-accent-light transition-colors">
            Discover
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ArrowDown size={20} className="text-accent dark:text-accent-light" />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}
