import { useEffect } from 'react';
import { ExternalLink, Github, PlayCircle, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ProjectSchematic } from './ProjectSchematic';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="surface-card rounded-2xl w-full max-w-3xl max-h-[88vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-hairline bg-[#FFFFFF]/95 dark:bg-[#12161C]/95 backdrop-blur-md">
          <div className="min-w-0 pr-4">
            <p className="font-mono text-xs accent-text">
              {project.number} · {project.category} · {project.status}
            </p>
            <h3 id="modal-project-title" className="text-lg sm:text-xl font-bold truncate">
              {project.title} — {project.fullName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-lg surface-elevated inline-flex items-center justify-center text-body hover:text-[var(--text-primary)] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="rounded-xl surface-elevated border border-hairline overflow-hidden">
            {project.imageUrl ? (
              <img src={project.imageUrl} alt={project.title} loading="lazy" className="w-full h-56 object-cover" />
            ) : (
              <div className="h-48">
                <ProjectSchematic type={project.schematicType} />
              </div>
            )}
            <div className="px-4 py-2 border-t border-hairline text-[11px] font-mono text-dim">
              {project.details.imageNote}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-colors"
              >
                Open Live Simulation <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25 font-semibold text-xs transition-colors"
              >
                Watch Video Demo <PlayCircle className="w-3.5 h-3.5" />
              </a>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg surface-card text-xs font-medium"
              >
                View Repository <Github className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center px-3 py-2 rounded-lg surface-elevated text-xs font-mono text-dim">
                GitHub Repo: Add link in src/data/projects.ts
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="surface-elevated rounded-xl p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider accent-text mb-2">Problem Statement</h4>
              <p className="text-sm text-body leading-relaxed">{project.details.problemStatement}</p>
            </div>
            <div className="surface-elevated rounded-xl p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider accent-text mb-2">Project Overview</h4>
              <p className="text-sm text-body leading-relaxed">{project.details.overview}</p>
            </div>
            <div className="surface-elevated rounded-xl p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider emerald-text mb-2">My Contribution</h4>
              <p className="text-sm text-body leading-relaxed">{project.details.contribution}</p>
            </div>
            <div className="surface-elevated rounded-xl p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider emerald-text mb-2">Development Process</h4>
              <p className="text-sm text-body leading-relaxed">{project.details.process}</p>
            </div>
          </div>

          <div className="surface-elevated rounded-xl p-4">
            <h4 className="font-mono text-xs uppercase tracking-wider accent-text mb-2.5">
              Technologies &amp; Components
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-2.5 py-1 rounded-md surface-card font-mono text-xs">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="surface-elevated rounded-xl p-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-dim mb-2">
              Challenges &amp; Lessons Learned
            </h4>
            <p className="text-sm text-body leading-relaxed">{project.details.challenges}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
