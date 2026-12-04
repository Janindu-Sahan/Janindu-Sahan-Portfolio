import { useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Download, Facebook, Github, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { EDUCATION, EXPERIENCES, PROJECTS, SOCIAL_LINKS } from '../data/portfolioData';

function downloadPortfolioCV() {
  const lines = [
    'KISANDU WETHMAL',
    'Software Engineer & Applied AI Undergraduate',
    `GitHub: ${SOCIAL_LINKS.github}`,
    `LinkedIn: ${SOCIAL_LINKS.linkedin}`,
    `Email: ${SOCIAL_LINKS.email}`,
    `Instagram: ${SOCIAL_LINKS.instagram}`,
    `Facebook: ${SOCIAL_LINKS.facebook}`,
    `WhatsApp: +94 71 717 0356`,
    '',
    'EXPERIENCE',
    ...EXPERIENCES.map((e) => `- ${e.role} | ${e.company} (${e.years})\n  ${e.desc}`),
    '',
    'EDUCATION',
    ...EDUCATION.map(
      (ed) =>
        `- ${ed.degree} | ${ed.school} (${ed.period})${
          ed.gpa && ed.gpaMax ? ` | GPA ${ed.gpa}/${ed.gpaMax}` : ''
        }`,
    ),
    '',
    'SELECTED PROJECTS',
    ...PROJECTS.map((p) => `- ${p.name} (${p.year}): ${p.desc} [${p.stack.join(', ')}]`),
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Kisandu-Wethmal-CV.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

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

      <button
        type="button"
        onClick={downloadPortfolioCV}
        aria-label="Download CV"
        className="w-10 h-10 bg-white dark:bg-dark-surface text-black dark:text-white border border-gray-200 dark:border-border-gray shadow-lg flex items-center justify-center rounded-full hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all hover:scale-110 group relative cursor-pointer"
      >
        <Download size={17} />
        <span className="absolute left-12 bg-black dark:bg-dark-surface text-white px-2.5 py-1 text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Download CV
        </span>
      </button>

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
