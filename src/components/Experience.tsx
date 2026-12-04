import { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });

  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 px-6 max-w-5xl mx-auto w-full z-10"
    >
      <div data-gsap-reveal className="text-center mb-16 md:mb-24">
        <h2 className="text-4xl md:text-7xl font-black tracking-wide leading-none text-black dark:text-white [word-spacing:0.15em]">
          Work <span className="text-accent dark:text-accent-light">Experience.</span>
        </h2>
        <div className="w-16 h-1 bg-accent rounded-full mx-auto mt-6" />
      </div>

      <div ref={timelineRef} className="relative w-full">
        <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gray-200 dark:bg-border-gray -translate-x-1/2 rounded-full overflow-hidden">
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="w-full h-full bg-accent rounded-full origin-top will-change-transform"
          />
        </div>

        <div className="space-y-12 md:space-y-20">
          {EXPERIENCES.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={`${exp.company}-${exp.years}`}
                initial={{ y: 32, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col md:flex-row items-start ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="absolute left-[20px] md:left-1/2 top-8 w-4 h-4 bg-white dark:bg-zinc-950 border-4 border-accent rounded-full -translate-x-1/2 z-10 shadow-[0_0_12px_rgba(94,7,28,0.35)]" />

                <div className="w-full md:w-1/2 pl-12 md:pl-0">
                  <div className={`md:px-10 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                    <div className="minimal-card p-8 rounded-3xl bg-white dark:bg-dark-surface border border-gray-100 dark:border-border-gray relative group hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-black/40">
                      <span className="text-xs font-black text-accent dark:text-accent-light tracking-[0.2em] mb-3 block uppercase tabular-nums">
                        {exp.years}
                      </span>
                      <h3 className="text-2xl font-bold text-black dark:text-white mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-gray-500 dark:text-zinc-400 mb-4">
                        {exp.company}
                      </p>
                      <p className="text-gray-600 dark:text-zinc-300 font-light leading-relaxed text-sm md:text-base">
                        {exp.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
