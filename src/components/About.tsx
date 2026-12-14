import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from 'motion/react';

function AnimatedCounter({
  end,
  suffix = '',
  label,
}: {
  end: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, end, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate(latest) {
        setValue(Math.floor(latest));
      },
    });
    return () => controls.stop();
  }, [inView, end]);

  return (
    <div className="flex flex-col">
      <span
        ref={ref}
        className="text-5xl md:text-6xl font-black tracking-tighter text-black dark:text-white font-outfit tabular-nums transition-colors duration-300"
      >
        {value}
        {suffix}
      </span>
      <span className="text-xs tracking-[0.2em] uppercase text-gray-400 dark:text-zinc-500 font-bold mt-2">
        {label}
      </span>
    </div>
  );
}

function ScrollWord({
  word,
  progress,
  range,
  highlight,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlight: boolean;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-2 lg:mr-3 ${highlight ? 'text-accent dark:text-accent-light font-bold' : ''
        }`}
    >
      {word}
    </motion.span>
  );
}

export function About() {
  const manifestoRef = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 85%', 'end 55%'],
  });

  const manifestoText =
    "I'm a Full Stack Developer & Software Engineer focused on designing and engineering scalable software systems, robust architectures, and production-ready digital products.";
  const words = manifestoText.split(' ');

  const focusAreas = ['Software Architecture', 'Full Stack Engineering','Backend Systems','SaaS Development','Database Architecture','API Engineering'];

  return (
    <section
      id="about"
      className="xmas-see-through relative py-24 md:py-36 px-6 max-w-6xl mx-auto w-full z-10 bg-white dark:bg-zinc-950 transition-colors duration-300"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row gap-14 md:gap-24 items-start"
      >
        <div className="flex-1 w-full">
          <div className="mb-12">
            <h2 className="text-5xl md:text-7xl font-black mb-4 uppercase tracking-tighter leading-none text-black dark:text-white">
              About
              <br />
              <span className="text-gray-300 dark:text-zinc-700">Me.</span>
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ originX: 0 }}
              className="w-24 h-1.5 bg-accent rounded-full"
            />
          </div>

          <div className="grid grid-cols-2 gap-10 mt-10 md:mt-20">
            <AnimatedCounter end={1} suffix="+" label="Years Exp" />
            <AnimatedCounter end={10} suffix="+" label="Projects" />
            <AnimatedCounter end={15} suffix="+" label="Technologies" />
            <AnimatedCounter end={100} suffix="%" label="Passion" />
          </div>
        </div>

        <div className="flex-[1.5] w-full flex flex-col justify-center space-y-8 md:space-y-10">
          <p
            ref={manifestoRef}
            className="text-2xl md:text-4xl lg:text-5xl font-medium text-gray-900 dark:text-zinc-100 leading-tight tracking-tight"
          >
            {words.map((word, idx) => {
              const start = idx / words.length;
              const end = start + 1 / words.length;
              const highlight =
                word.includes('Software') ||
                word.includes('Engineer') ||
                word.includes('Full Stack ') ||
                word.includes('Developer') ;
              return (
                <ScrollWord
                  key={`${word}-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                  highlight={highlight}
                />
              );
            })}
          </p>

          <p className="text-lg md:text-xl text-gray-500 dark:text-zinc-400 font-light leading-relaxed">
            My work spans the entire software development lifecycle, from system architecture and database design to frontend engineering, backend development, and deployment. I specialize in building end-to-end applications, SaaS platforms, multi-tenant systems, and desktop solutions using modern technologies.
          </p>

          <div className="pt-4 border-t border-gray-100 dark:border-border-gray flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-gray-700 dark:text-zinc-300">
            {focusAreas.map((area, i) => (
              <span key={area} className="inline-flex items-center gap-3">
                <span className="hover:text-accent-hover dark:hover:text-accent-light transition-colors">
                  {area}
                </span>
                {i < focusAreas.length - 1 && (
                  <span aria-hidden="true" className="text-gray-300 dark:text-zinc-700">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
