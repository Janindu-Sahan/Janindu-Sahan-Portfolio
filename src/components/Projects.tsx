import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, CheckCircle2, FileText, FolderKanban, Github, Globe, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

function ArchitecturalPreview({ type }: { type: 'visa' | 'docmgmt' }) {
  if (type === 'visa') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-slate-50 via-white to-accent/5 dark:from-dark-surface dark:via-dark-surface dark:to-accent/20 p-6 flex flex-col justify-between select-none">
        <div className="flex items-center justify-between border-b border-gray-200/80 dark:border-border-gray pb-3">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-accent dark:text-accent-light" />
            <span className="text-xs font-bold tracking-tight text-gray-900 dark:text-zinc-100">
              Global Corporate Visa Portal
            </span>
          </div>
          <span className="text-[10px] font-mono text-gray-500 dark:text-zinc-400">EN · FR · DE</span>
        </div>

        <div className="space-y-2.5 my-auto">
          {[
            {
              applicant: 'Executive Work Permit #4821',
              stage: 'Approved',
              tone: 'text-emerald-600 dark:text-emerald-400',
            },
            {
              applicant: 'Technical Transfer #4829',
              stage: 'Reviewing',
              tone: 'text-accent dark:text-accent-light',
            },
            {
              applicant: 'Advisory Residency #4834',
              stage: 'Verified',
              tone: 'text-blue-600 dark:text-blue-400',
            },
          ].map((row) => (
            <div
              key={row.applicant}
              className="flex items-center justify-between bg-white dark:bg-dark-surface rounded-xl px-3.5 py-2.5 border border-gray-100 dark:border-border-gray shadow-xs"
            >
              <span className="text-xs font-medium text-gray-800 dark:text-zinc-200 truncate">
                {row.applicant}
              </span>
              <span className={`text-[11px] font-semibold shrink-0 ml-3 ${row.tone}`}>
                {row.stage}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 text-[11px] text-gray-500 dark:text-zinc-400 border-t border-gray-100 dark:border-border-gray">
          <span>TanStack Query + Express</span>
          <span className="font-semibold text-gray-800 dark:text-zinc-200">jsPDF Export Ready</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 via-white to-indigo-50/70 dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950/40 p-6 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between border-b border-gray-200/80 dark:border-border-gray pb-3">
        <div className="flex items-center gap-2">
          <FolderKanban className="w-4 h-4 text-accent dark:text-accent-light" />
          <span className="text-xs font-bold tracking-tight text-gray-900 dark:text-zinc-100">
            Enterprise Document &amp; Task Hub
          </span>
        </div>
        <span className="text-[10px] font-mono text-gray-500 dark:text-zinc-400">RBAC · AES</span>
      </div>

      <div className="grid grid-cols-2 gap-3 my-auto">
        <div className="bg-white dark:bg-dark-surface rounded-xl p-3 border border-gray-100 dark:border-border-gray shadow-xs">
          <div className="flex items-center gap-1.5 text-gray-500 dark:text-zinc-400 text-[11px] mb-1">
            <FileText className="w-3.5 h-3.5 text-accent dark:text-accent-light" />
            <span>Compliance Vault</span>
          </div>
          <p className="text-lg font-black text-black dark:text-white tabular-nums">1,284</p>
          <p className="text-[10px] text-gray-400 dark:text-zinc-500">Encrypted records</p>
        </div>

        <div className="bg-white dark:bg-dark-surface rounded-xl p-3 border border-gray-100 dark:border-border-gray shadow-xs">
          <div className="flex items-center gap-1.5 text-gray-500 dark:text-zinc-400 text-[11px] mb-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Automated Flows</span>
          </div>
          <p className="text-lg font-black text-black dark:text-white tabular-nums">98.4%</p>
          <p className="text-[10px] text-gray-400 dark:text-zinc-500">On-time sign-off</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 text-[11px] text-gray-500 dark:text-zinc-400 border-t border-gray-100 dark:border-border-gray">
        <span>ExcelJS + PDFKit Engine</span>
        <span className="font-semibold text-gray-800 dark:text-zinc-200">Audit Trail Active</span>
      </div>
    </div>
  );
}

function ProjectVisual({ project, className = '' }: { project: ProjectItem; className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <img
        src={project.image}
        alt={project.name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover brightness-[0.96] group-hover:scale-105 transition-transform duration-700 ${className}`}
      />
    );
  }

  return <ArchitecturalPreview type={project.visualType ?? 'docmgmt'} />;
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const projectDetails = project.features ?? project.stack;
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 160, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 160, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ['4deg', '-4deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-4deg', '4deg']);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !window.matchMedia('(hover: hover)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      role="button"
      tabIndex={0}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="relative group cursor-pointer h-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-[2rem]"
    >
      <div data-gsap-item className="h-full">
        <div className="minimal-card h-full p-6 md:p-8 rounded-[2rem] bg-white dark:bg-dark-surface relative overflow-hidden transition-all duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] dark:group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] group-hover:-translate-y-1.5 border border-gray-100 dark:border-border-gray flex flex-col">
          <div className="flex items-center justify-between mb-6 z-10">
            <div className="w-10 h-10 rounded-2xl bg-gray-50 dark:bg-dark-surface border border-gray-100 dark:border-border-gray flex items-center justify-center text-sm font-black text-gray-400 dark:text-zinc-400 group-hover:bg-accent-hover group-hover:text-white group-hover:border-accent-hover transition-all duration-300 tabular-nums">
              0{index + 1}
            </div>
            <div className="flex gap-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.name} on GitHub`}
                onClick={(e) => e.stopPropagation()}
                className="w-10 h-10 rounded-full bg-gray-50 dark:bg-dark-surface flex items-center justify-center text-gray-600 dark:text-zinc-300 hover:bg-accent/5 dark:hover:bg-accent/20 hover:text-accent-hover dark:hover:text-accent-light transition-colors"
              >
                <Github size={17} />
              </a>
              <span className="w-10 h-10 rounded-full bg-gray-50 dark:bg-dark-surface flex items-center justify-center text-gray-600 dark:text-zinc-300 group-hover:bg-accent/5 dark:group-hover:bg-accent/20 group-hover:text-accent-hover dark:group-hover:text-accent-light transition-colors">
                <ArrowUpRight size={17} />
              </span>
            </div>
          </div>

          <div className="w-full h-60 md:h-64 rounded-2xl overflow-hidden mb-7 relative z-10 bg-gray-50 dark:bg-dark-surface border border-gray-100 dark:border-border-gray">
            <ProjectVisual project={project} />
            <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500 pointer-events-none" />
          </div>

          <div className="flex-1 flex flex-col z-10">
            <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-zinc-500 font-medium mb-2">
              <span>{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
            </div>

            <h3 className="text-2xl font-black uppercase tracking-tighter text-black dark:text-white mb-2.5 group-hover:text-accent-hover dark:group-hover:text-accent-light transition-colors">
              {project.name}
            </h3>

            <p className="text-gray-500 dark:text-zinc-400 leading-relaxed font-light mb-6 line-clamp-3 text-sm md:text-base">
              {project.desc}
            </p>

            <div className="mt-auto pt-4 border-t border-gray-100 dark:border-border-gray flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-gray-500 dark:text-zinc-400">
              {projectDetails.slice(0, 4).map((tech, tIdx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span>{tech}</span>
                  {tIdx < Math.min(projectDetails.length, 4) - 1 && (
                    <span aria-hidden="true" className="text-gray-300 dark:text-zinc-700">
                      /
                    </span>
                  )}
                </span>
              ))}
              {projectDetails.length > 4 && (
                <span className="text-gray-400 dark:text-zinc-500">
                  +{projectDetails.length - 4} more
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const projectDetails = project?.features ?? project?.stack ?? [];

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-dark-surface rounded-[2rem] max-w-3xl w-full overflow-hidden shadow-2xl border border-gray-100 dark:border-border-gray relative max-h-[90dvh] flex flex-col"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/90 dark:bg-dark-surface/90 backdrop-blur border border-gray-200 dark:border-border-gray flex items-center justify-center text-gray-800 dark:text-zinc-200 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="w-full h-64 md:h-80 bg-gray-50 dark:bg-dark-surface border-b border-gray-100 dark:border-border-gray shrink-0">
              <ProjectVisual project={project} />
            </div>

            <div className="p-7 md:p-10 overflow-y-auto custom-scrollbar">
              <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-zinc-500 font-medium mb-2">
                <span>{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.role}</span>
              </div>

              <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-black dark:text-white mb-4">
                {project.name}
              </h3>

              <p className="text-gray-600 dark:text-zinc-300 leading-relaxed font-light mb-6">
                {project.longDesc}
              </p>

              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-zinc-500 mb-2">
                  {project.features ? 'Core Features' : 'Architecture & Stack'}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-gray-700 dark:text-zinc-300">
                  {projectDetails.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-3">
                      <span>{tech}</span>
                      {idx < projectDetails.length - 1 && (
                        <span aria-hidden="true" className="text-gray-300 dark:text-zinc-700">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3.5 px-6 bg-black dark:bg-white text-white dark:text-black font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-accent-hover dark:hover:bg-accent-hover dark:hover:text-white transition-colors"
                  >
                    <ArrowUpRight size={17} />
                    Live Demo
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3.5 px-6 bg-gray-50 dark:bg-dark-surface text-black dark:text-white border border-gray-200 dark:border-border-gray font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-gray-100 dark:hover:bg-border-gray transition-colors"
                >
                  <Github size={17} />
                  View Source
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const completedProjects = PROJECTS.filter((project) => project.status !== 'upcoming');
  const upcomingProjects = PROJECTS.filter((project) => project.status === 'upcoming');

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 px-6 max-w-6xl mx-auto w-full z-10 bg-transparent"
    >
      <div data-gsap-reveal className="text-center mb-16 md:mb-20">
        <h2 className="text-4xl md:text-7xl font-black tracking-wide leading-none text-black dark:text-white [word-spacing:0.15em]">
          Featured <span className="text-accent dark:text-accent-light">Projects.</span>
        </h2>
        <p className="text-gray-500 dark:text-zinc-400 max-w-xl mx-auto mt-5 text-lg font-light">
          Production web ecosystems, mobile platforms, and applied AI systems built end to end.
        </p>
        <div className="w-16 h-1 bg-accent rounded-full mx-auto mt-6" />
      </div>

      <div data-gsap-stagger className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        {completedProjects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            onSelect={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {upcomingProjects.length > 0 && (
        <div className="mt-20 md:mt-24">
          <div data-gsap-reveal className="text-center mb-10 md:mb-12">
            <h3 className="text-4xl md:text-7xl font-black tracking-wide leading-none text-black dark:text-white [word-spacing:0.15em]">
             Upcoming <span className="text-accent dark:text-accent-light">Projects.</span>
            </h3>
            <p className="text-gray-500 dark:text-zinc-400 max-w-xl mx-auto mt-4 font-light">
              A preview of projects currently in the pipeline.
            </p>
            <div className="w-12 h-1 bg-accent rounded-full mx-auto mt-5" />
          </div>

          <div data-gsap-stagger className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {upcomingProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      )}

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
