import eduversePortrait from '../assets/images/eduverse.webp';
import mavanEditzThumbnail from '../assets/images/mavan-editz.webp';
import posInventorySystemThumbnail from '../assets/images/pos-inventory-system.webp';
import mosBurgerThumbnail from '../assets/images/mos-burgers.webp';
import sarasaviEnterpriseThumbnail from '../assets/images/sarasavi-pos.webp';
import sportComplexBookingThumbnail from '../assets/images/sport-complex-booking.webp';
import heroPortrait from '../assets/images/hero-portrait.webp';
import botAvatar from '../assets/images/bot-avatar.webp';

export interface SkillCategory {
  category: string;
  iconKey: 'code' | 'server' | 'smartphone' | 'database' | 'wrench';
  skills: string[];
  color: 'accent';
}

export interface ServiceItem {
  title: string;
  description: string;
  iconKey: 'monitor' | 'smartphone' | 'cpu' | 'code' | 'shopping-cart' | 'user' | 'layers';
  gradient: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  desc: string;
  longDesc: string;
  stack: string[];
  features?: string[];
  image?: string;
  visualType?: 'visa' | 'docmgmt';
  status?: 'upcoming';
  githubUrl: string;
  liveUrl?: string;
  year: string;
  role: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  years: string;
  desc: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  school: string;
  gpa?: string;
  gpaMax?: string;
}

export const HERO_PORTRAIT_URL = heroPortrait;
export const BOT_AVATAR_URL = botAvatar;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Languages & Frameworks',
    iconKey: 'code',
    skills: ['JavaScript', 'TypeScript', 'Java', 'Python', 'PHP', 'C#', 'HTML5', 'CSS3', 'React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap',],
    color: 'accent',
  },
  {
    category: 'Web & API Development',
    iconKey: 'server',
    skills: ['Node.js', 'Express.js', 'NestJS', 'Spring Boot', 'Laravel', 'REST APIs', 'Prisma ORM', 'Next.js API Routes',],
    color: 'accent',
  },
  {
    category: 'Desktop & Mobile Development',
    iconKey: 'smartphone',
    skills: ['Tauri', 'Electron.js', 'React Native', 'C# / .NET', 'Windows Desktop Development',],
    color: 'accent',
  },
  {
    category: 'Databases & Storage',
    iconKey: 'database',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase / Firestore',],
    color: 'accent',
  },
  {
    category: 'Tools & IDEs',
    iconKey: 'wrench',
    skills: ['Docker', 'Linux & VPS Management', 'AWS / Cloud Services', 'CI/CD & Deployment',],
    color: 'accent',
  },

  {
    category: 'Version Control & Collaboration',
    iconKey: 'code',
    skills: ['Git', 'GitHub', 'GitLab',],
    color: 'accent',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Web App Development',
    description:
      'Building fast, responsive, and user-friendly web applications using modern technologies.',
    iconKey: 'monitor',
    gradient: 'from-accent-hover to-accent-light',
  },
  {
    title: 'Mobile App Development',
    description:
      'Building user-friendly mobile applications for iOS and Android with smooth performance and modern designs.',
    iconKey: 'smartphone',
    gradient: 'from-accent-hover to-accent-light',
  },
  {
    title: 'Custom Software Development',
    description:
      'Developing reliable software solutions, business tools, and backend systems to simplify and improve business operations.',
    iconKey: 'cpu',
    gradient: 'from-accent-hover to-accent-light',
  },
  {
    title: 'E-Commerce Development',
    description:
      'Creating secure online stores with payment integration, product management, and seamless shopping experiences.',
    iconKey: 'shopping-cart',
    gradient: 'from-accent-hover to-accent-light',
  },
  {
    title: 'Portfolio Development',
    description:
      'Designing modern, interactive portfolios that help individuals and businesses showcase their work professionally.',
    iconKey: 'user',
    gradient: 'from-accent-hover to-accent-light',
  },
  {
    title: 'Full-Stack Development',
    description:
      'Building complete applications, from frontend interfaces and backend systems to database design and deployment.',
    iconKey: 'layers',
    gradient: 'from-accent-hover to-accent-light',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'eduverse',
    name: 'EduVerse',
    desc: 'An enterprise-grade school management SaaS platform built with Next.js 16 and NestJS 11.',
    longDesc:
      'An enterprise-grade school management SaaS platform built with Next.js 16 and NestJS 11. Designed with a multi-tenant architecture, secure role-based access control across six user levels, and PostgreSQL row-level tenant isolation using Prisma ORM. Includes asynchronous JWT authentication, barcode-based attendance tracking, and dynamic dashboards tailored to each user role.',
    stack: [
      'Next.js',
      'NestJS',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Prisma ORM',
      'JWT',
      'RBAC',
    ],
    image: eduversePortrait,
    githubUrl: 'https://github.com/Janindu-Sahan',
    year: '2026',
    role: 'Full-Stack Developer',
  },
  {
    id: 'mavan-editz',
    name: 'Mavan Editz',
    desc: 'A modern, responsive, mobile-first portfolio website for a creative editing brand, deployed on Vercel.',
    longDesc:
      'A modern, responsive portfolio website for Mavan Editz, a creative editing brand. Designed to showcase creative work with dedicated sections for services, pricing, and about information, plus a direct way for clients to get in touch. Built with a mobile-first layout and deployed on Vercel.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    image: mavanEditzThumbnail,
    githubUrl: 'https://github.com/Janindu-Sahan',
    year: '2026',
    role: 'Full-Stack Developer',
  },
  {
    id: 'pos-inventory-management',
    name: 'POS and Inventory Management System',
    desc: 'A web-based point-of-sale and business management system built with PHP and MySQL for Sarasavi Enterprises.',
    longDesc:
      'A web-based point-of-sale and business management system built with PHP and MySQL for Sarasavi Enterprises. Features role-based login that directs seven user roles to their own dashboards, barcode-based product lookup at the cashier with bill printing, and modules for inventory, suppliers, purchasing, orders, shipments, sales and finance. Includes bcrypt password verification, Chart.js visualisations, business reports and a product catalogue with category filtering.',
    stack: [
      'PHP',
      'MySQL',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Chart.js',
      'Font Awesome',
      'bcrypt',
      'Role-Based Dashboards',
    ],
    image: posInventorySystemThumbnail,
    githubUrl: 'https://github.com/Janindu-Sahan',
    year: '2025',
    role: 'Full-Stack Developer',
  },
  {
    id: 'mos-burger',
    name: 'MOS Burger – Food Ordering and Store Management System',
    desc: 'A responsive burger restaurant ordering and store management web application developed as a university final project.',
    longDesc:
      'A responsive web application for a burger restaurant, developed as a university final project. Includes a menu with category filtering and live search, an order panel with automatic totals, and customer management with add, search, edit and delete functions. A store management module handles menu items, stock quantities, low-stock indicators and total inventory value. Built with vanilla JavaScript, with data held in memory for demonstration.',
    stack: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'Bootstrap 5',
      'SweetAlert2',
      'Font Awesome',
      'Bootstrap Icons',
      'Animate.css',
    ],
    image: mosBurgerThumbnail,
    githubUrl: 'https://github.com/Janindu-Sahan',
    year: '2025',
    role: 'Front-End Developer · University Project',
  },
  {
    id: 'sales-point-pos-solution',
    name: 'Sales Point POS Solution',
    desc: 'An offline-first point-of-sale and business management application for Windows, designed to simplify retail operations.',
    longDesc:
      'A modern, offline-first point-of-sale and business management application designed to simplify retail operations. Developed for Windows, the solution focuses on efficient sales processing, product management, inventory tracking, and reliable receipt printing. Designed to provide a seamless checkout experience with dependable local data management, allowing businesses to operate without relying on an internet connection.',
    stack: ['Tauri', 'React', 'TypeScript', 'Vite', 'PostgreSQL', 'Rust'],
    status: 'upcoming',
    githubUrl: 'https://github.com/Janindu-Sahan',
    image: sarasaviEnterpriseThumbnail,
    year: '2026',
    role: 'Upcoming Project · Desktop Application Development',
  },
  {
    id: 'sport-complex-booking',
    name: 'Sport Complex Booking System',
    desc: 'A digital booking and facility management solution for sports reservations and membership management.',
    longDesc:
      'A digital booking and facility management solution designed to simplify sports facility reservations and membership management. The system combines an online booking platform with a dedicated desktop application, allowing customers to reserve facilities conveniently while providing administrators with tools to manage bookings and memberships. Includes online reservations, membership ID management, and a streamlined booking experience.',
    stack: [],
    features: [
      'Online Booking',
      'Desktop Management Application',
      'Membership ID Management',
      'Reservation Management',
    ],
    visualType: 'docmgmt',
    status: 'upcoming',
    githubUrl: 'https://github.com/Janindu-Sahan',
    image: sportComplexBookingThumbnail,
    year: '2026',
    role: 'Full-Stack Developer · In Development',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Associate Software Engineer',
    company: 'KWINGS MEDIA',
    years: 'OCT 2026 - PRESENT',
    desc: 'Full-Stack & Software Development: Developing modern software solutions, business applications, and system integrations. Working across frontend, backend, database management, and desktop application development to deliver reliable and scalable business solutions.',
  },
  {
    role: 'Intern',
    company: 'KWINGS MEDIA',
    years: 'MAY 2026 - OCT 2026',
    desc: 'Software Development Internship: Supported the development of web applications and business solutions, gaining hands-on experience across frontend, backend, and database work.',
  },
  {
    role: 'Freelance Full-Stack Developer',
    company: 'Self-Employed',
    years: '2025 - APR 2026',
    desc: 'Independent Software Development: Designed and developed custom web applications and business solutions for clients. Focused on responsive interfaces, backend development, database integration, and delivering practical solutions based on client requirements.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: 'Expected 2028',
    degree: 'BSc (Hons) Computer Science',
    school: 'University of Bedfordshire | Top-Up Programme',
  },
  {
    period: '2025 - 2026',
    degree: 'Pearson BTEC Level 5 HND in Computing (Software Engineering)',
    school: 'ESOFT Metro Campus | Sri Lanka',
  },
  {
    period: '2023 - 2024',
    degree: 'Certificate in English',
    school: 'National Institute of Business Management (NIBM)',
  },
];

export const JANINDU_FAQ: Record<string, string> = {
  janindu:
    'Janindu Sahan is a Computer Science undergraduate at the University of Bedfordshire and Associate Software Engineer at KWINGS MEDIA. He specializes in full-stack software development, business applications, and system integrations.',
  assistance:
    'Janindu can assist you with:\n• AI & Machine Learning Integration (LLMs, Computer Vision)\n• Full-Stack Web Development (React, Node.js, Spring Boot)\n• Mobile App Development (React Native, Android Java)\n• UI/UX Design & System Architecture',
  skills:
    'Core stack includes Python, Java, C#, JavaScript, SQL, PHP, React.js, Node.js, Spring Boot, React Native, PostgreSQL, MySQL, MongoDB, and Firebase.',
  education:
    'Pursuing a BSc (Hons) Computer Science top-up programme at the University of Bedfordshire, expected in 2028. Previously completed a Pearson BTEC Level 5 HND in Computing (Software Engineering) at ESOFT Metro Campus and a Certificate in English at NIBM.',
  experience:
    'Working as an Associate Software Engineer at KWINGS MEDIA (October 2026–Present), after an internship there (May–October 2026) and freelance full-stack development from 2025 to April 2026.',
  contact:
    'You can reach Janindu directly via the contact form below, on LinkedIn (janindu-sahan-9518b436a), GitHub (@Janindu-Sahan), or WhatsApp (+94 71 717 0356).',
  default:
    "Thanks for your message! I'm Janindu AI, a quick-info assistant for Janindu Sahan's portfolio. Ask me about Janindu, his assistance, skills, education, experience, or contact info!",
};

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/janindu-sahan-9518b436a/',
  github: 'https://github.com/Janindu-Sahan',
  instagram: 'https://www.instagram.com/janindu_sahan_/',
  facebook: 'https://www.facebook.com/janindu.sahan.39',
  whatsapp: 'https://api.whatsapp.com/send?phone=94717170356',
  email: 'dev.janindusahan@gmail.com',
};
