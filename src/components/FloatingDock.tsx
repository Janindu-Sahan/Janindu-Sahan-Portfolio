import { useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Download, Facebook, Github, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import cvUrl from '../assets/Janindu_Sahan_CV.pdf?url';
import { SOCIAL_LINKS } from '../data/portfolioData';

export function FloatingDock() {
  const [visible, setVisible] = useState(true);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (latest > prev && latest > 150) {
      setVisible(false);
    } else {
      setVisible(true);
    }
  });

  const socialItems = [
    {
      label: 'LinkedIn',
      href: SOCIAL_LINKS.linkedin,
      bg: 'bg-[#0077B5]',
      icon: <Linkedin size={18} />,
    },
    {
      label: 'GitHub',
      href: SOCIAL_LINKS.github,
      bg: 'bg-[#24292e]',
      icon: <Github size={18} />,
    },
    {
      label: 'Instagram',
      href: SOCIAL_LINKS.instagram,
      bg: 'bg-[#E4405F]',
      icon: <Instagram size={18} />,
    },
    {
      label: 'Facebook',
      href: SOCIAL_LINKS.facebook,
      bg: 'bg-[#1877F2]',
      icon: <Facebook size={18} />,
    },
  ];

  return (
    <motion.div
      variants={{
        visible: { opacity: 1, x: 0, scale: 1 },
        hidden: { opacity: 0, x: -90, scale: 0.85 },
      }}
      animate={visible ? 'visible' : 'hidden'}
      initial="visible"
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="hidden lg:flex fixed bottom-8 left-8 z-50 flex-col gap-3.5"
    >
      {socialItems.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={item.label}
          className={`w-10 h-10 ${item.bg} text-white shadow-lg flex items-center justify-center rounded-full hover:scale-110 transition-transform group relative`}
        >
          {item.icon}
          <span className="absolute left-12 bg-black text-white px-2.5 py-1 text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            {item.label}
          </span>
        </a>
      ))}

      <div className="w-10 h-[1px] bg-gray-200 dark:bg-border-gray my-0.5" />

      <a
        href={cvUrl}
        download="Janindu_Sahan_CV.pdf"
        aria-label="Download CV"
        className="w-10 h-10 bg-white dark:bg-dark-surface text-black dark:text-white border border-gray-200 dark:border-border-gray shadow-lg flex items-center justify-center rounded-full hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all hover:scale-110 group relative cursor-pointer"
      >
        <Download size={17} />
        <span className="absolute left-12 bg-black dark:bg-dark-surface text-white px-2.5 py-1 text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Download CV
        </span>
      </a>

      <a
        href={SOCIAL_LINKS.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="w-10 h-10 bg-[#25D366] text-white shadow-lg flex items-center justify-center rounded-full hover:bg-[#128C7E] transition-all hover:scale-110 group relative"
      >
        <MessageCircle size={18} />
        <span className="absolute left-12 bg-black text-white px-2.5 py-1 text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          WhatsApp Me
        </span>
      </a>
    </motion.div>
  );
}
