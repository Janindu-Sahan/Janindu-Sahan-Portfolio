import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function Education() {
  return (
    <section
      id="education"
      className="xmas-tinted relative w-full py-24 md:py-32 px-6 overflow-x-clip flex justify-center bg-gray-50 dark:bg-dark-surface/50 border-t border-gray-100 dark:border-border-gray/80 transition-colors duration-300"
    >
      <div className="max-w-5xl w-full mx-auto relative z-10">
        <div data-gsap-reveal className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-7xl font-black tracking-wide leading-none text-black dark:text-white [word-spacing:0.15em]">
            Academic <span className="text-accent dark:text-accent-light">Journey.</span>
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mt-6" />
        </div>

        <div className="relative pl-8 md:pl-12">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
            className="absolute left-3 md:left-5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-accent via-accent-light to-gray-200 dark:to-border-gray rounded-full"
          />

          <div className="space-y-8">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="absolute -left-[29px] md:-left-[37px] top-7 w-7 h-7 rounded-full bg-white dark:bg-dark-surface border-2 border-accent flex items-center justify-center text-accent dark:text-accent-light shadow-sm">
                  <GraduationCap size={14} />
                </div>

                <div className="minimal-card p-7 md:p-9 rounded-3xl bg-white dark:bg-dark-surface border border-gray-100 dark:border-border-gray hover:shadow-xl hover:shadow-gray-200/40 dark:hover:shadow-black/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-accent dark:text-accent-light block mb-2 tabular-nums">
                      {edu.period}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-black dark:text-white tracking-tight mb-1.5">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium">
                      {edu.school}
                    </p>
                  </div>

                  {edu.gpa && edu.gpaMax && (
                    <div className="shrink-0 md:text-right border-t md:border-t-0 md:border-l border-gray-100 dark:border-border-gray pt-4 md:pt-0 md:pl-8">
                      <span className="text-[11px] uppercase tracking-widest font-bold text-gray-400 dark:text-zinc-500 block">
                        Cumulative GPA
                      </span>
                      <div className="flex items-baseline md:justify-end gap-1 mt-1 tabular-nums">
                        <span className="text-3xl font-black text-black dark:text-white font-outfit">
                          {edu.gpa}
                        </span>
                        <span className="text-sm font-medium text-gray-400 dark:text-zinc-500">
                          / {edu.gpaMax}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
