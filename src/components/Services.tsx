import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Code2, Cpu, Layers, Monitor, ShoppingCart, Smartphone, Sparkles, User } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';

function renderServiceIcon(key: ServiceItem['iconKey']) {
  switch (key) {
    case 'monitor':
      return <Monitor className="w-7 h-7 text-white" />;
    case 'smartphone':
      return <Smartphone className="w-7 h-7 text-white" />;
    case 'cpu':
      return <Cpu className="w-7 h-7 text-white" />;
    case 'code':
      return <Code2 className="w-7 h-7 text-white" />;
    case 'shopping-cart':
      return <ShoppingCart className="w-7 h-7 text-white" />;
    case 'user':
      return <User className="w-7 h-7 text-white" />;
    case 'layers':
      return <Layers className="w-7 h-7 text-white" />;
  }
}

export function Services() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const colOneY = useTransform(scrollYProgress, [0, 1], [12, -16]);
  const colTwoY = useTransform(scrollYProgress, [0, 1], [24, -32]);
  const colThreeY = useTransform(scrollYProgress, [0, 1], [8, -12]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-24 md:py-32 px-6 md:px-8 max-w-7xl mx-auto w-full overflow-x-clip"
    >
      <div className="relative mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-4xl md:text-7xl font-black tracking-wide leading-none mb-6 text-black dark:text-white [word-spacing:0.15em]">
            What I <span className="text-accent dark:text-accent-light">Offer</span>
          </h2>
          <p className="mx-auto text-gray-500 dark:text-zinc-400 text-lg md:text-xl font-light leading-relaxed">
            I provide specialized technology solutions to help individuals and businesses build,
            scale, and innovate in the digital landscape.
          </p>
        </motion.div>

        <div className="absolute right-0 top-1/2 hidden h-24 w-24 -translate-y-1/2 animate-spin-slow items-center justify-center rounded-full border-2 border-dashed border-gray-200 dark:border-border-gray md:flex">
          <div className="w-16 h-16 rounded-full bg-black dark:bg-dark-surface flex items-center justify-center">
            <Sparkles className="text-white w-7 h-7" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-6">
        {SERVICES.map((service, idx) => {
          const columnIndex = idx % 3;
          const parallaxY =
            columnIndex === 0 ? colOneY : columnIndex === 1 ? colTwoY : colThreeY;

          return (
            <motion.div
              key={service.title}
              style={isDesktop ? { y: parallaxY } : undefined}
              className="will-change-transform"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.02 }}
                className="group relative h-full p-8 rounded-3xl bg-white dark:bg-dark-surface border border-gray-100 dark:border-border-gray shadow-xl shadow-gray-200/40 dark:shadow-black/30 hover:shadow-2xl hover:shadow-accent/10 dark:hover:shadow-accent/20 transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-md group-hover:scale-105 transition-transform duration-300`}
                >
                  {renderServiceIcon(service.iconKey)}
                </div>

                <h3 className="text-xl font-bold text-black dark:text-white mb-3 tracking-tight group-hover:text-accent-hover dark:group-hover:text-accent-light transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-500 dark:text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
