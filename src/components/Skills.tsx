import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Code2, Database, Server, Smartphone, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

const COLOR_STYLES: Record<
  SkillCategory['color'],
  {
    iconBackground: string;
    iconColor: string;
    titleHover: string;
  }
> = {
  accent: {
    iconBackground: 'bg-accent/10 border-accent/20',
    iconColor: 'text-accent-hover dark:text-accent-light',
    titleHover: 'group-hover:text-accent-hover dark:group-hover:text-accent-light',
  },
};

function renderSkillIcon(iconKey: SkillCategory['iconKey'], featured: boolean) {
  const iconClassName = featured ? 'h-6 w-6' : 'h-5 w-5';

  switch (iconKey) {
    case 'code':
      return <Code2 className={iconClassName} aria-hidden="true" />;
    case 'server':
      return <Server className={iconClassName} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={iconClassName} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClassName} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={iconClassName} aria-hidden="true" />;
  }
}

export function Skills() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="xmas-tinted relative w-full overflow-x-clip border-y border-gray-200 bg-zinc-50 px-4 py-20 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#09090B] sm:px-6 md:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <header data-gsap-reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <h2 className="text-4xl font-bold tracking-wide text-gray-950 dark:text-zinc-100 md:text-7xl [word-spacing:0.25em]">
            Technical <span className="text-accent dark:text-accent-light">Arsenal.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-600 dark:text-zinc-400 sm:text-lg">
            Technologies and tools I use to engineer scalable applications and modern digital
            experiences.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {SKILL_CATEGORIES.map((group, idx) => {
            const theme = COLOR_STYLES[group.color];
            const featured = idx === 0;
            const gridSpan = featured
              ? 'md:col-span-2 lg:col-span-6'
              : idx < 4
                ? 'md:col-span-1 lg:col-span-2'
                : 'md:col-span-1 lg:col-span-3';

            return (
              <motion.article
                key={group.category}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                animate={
                  shouldReduceMotion || inView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 18 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.4,
                  delay: shouldReduceMotion ? 0 : idx * 0.06,
                  ease: [0.2, 0.7, 0.2, 1],
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-[border-color,box-shadow,background-color] duration-300 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10 motion-reduce:transition-none dark:border-white/[0.08] dark:bg-[#111114] ${
                  featured ? 'p-6 sm:p-8 lg:p-9' : 'p-5 sm:p-6'
                } ${gridSpan}`}
              >
                {featured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent/5 blur-3xl"
                  />
                )}

                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.18em] text-accent/80 dark:text-accent-light/80">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-medium tracking-[0.16em] text-gray-400 dark:text-zinc-600">
                    TECH STACK
                  </span>
                </div>

                <div className={`relative z-10 mb-5 flex items-center ${featured ? 'gap-4' : 'gap-3'}`}>
                  <div
                    className={`flex shrink-0 items-center justify-center rounded-xl border ${theme.iconBackground} ${theme.iconColor} transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none ${
                      featured ? 'h-12 w-12 lg:h-14 lg:w-14' : 'h-10 w-10'
                    }`}
                  >
                    {renderSkillIcon(group.iconKey, featured)}
                  </div>
                  <h3
                    className={`min-w-0 font-semibold leading-snug tracking-tight text-gray-900 transition-colors duration-200 dark:text-zinc-100 ${
                      featured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                    } ${theme.titleHover}`}
                  >
                    {group.category}
                  </h3>
                </div>

                <div className={`relative z-10 flex flex-wrap ${featured ? 'gap-2.5' : 'gap-2'}`}>
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex max-w-full items-center justify-center break-words rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-center text-xs font-medium text-gray-700 transition-colors duration-200 hover:border-accent/50 hover:bg-accent/10 hover:text-accent-hover motion-reduce:transition-none dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:text-accent-light sm:text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
