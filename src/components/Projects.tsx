import { useState } from 'react';
import { ArrowUpRight, ExternalLink, PlayCircle } from 'lucide-react';
import { projectsData } from '../data/projects';
import type { ProjectItem } from '../types/portfolio';
import { ProjectSchematic } from './ProjectSchematic';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-20 lg:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest accent-text mb-2">02 / Featured Projects</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Selected Prototypes &amp; Initiatives</h2>
          </div>
          <p className="text-sm text-body max-w-md">
            Real student builds, hardware prototypes, and community initiatives. Click any project to inspect its full engineering breakdown.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((p) => {
            const badgeClass =
              p.statusTone === 'emerald'
                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25'
                : 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/25';

            return (
              <article key={p.id} className="surface-card rounded-2xl overflow-hidden flex flex-col justify-between group">
                <div>
                  <div className="h-44 border-b border-hairline surface-elevated relative overflow-hidden">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.title} loading="lazy" className="w-full h-full object-cover" />
                    ) : (
                      <ProjectSchematic type={p.schematicType} />
                    )}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#F8FAFC]/90 dark:bg-[#0B0D10]/85 border border-hairline font-mono text-[10px] tracking-wider text-dim">
                      {p.number}
                    </div>
                    <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-md border font-mono text-[10px] ${badgeClass}`}>
                      {p.status}
                    </div>
                  </div>

                  <div className="p-6 space-y-3.5">
                    <div>
                      <p className="font-mono text-[11px] text-dim mb-1">{p.category}</p>
                      <h3 className="text-xl font-bold tracking-tight group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-xs text-dim mt-0.5">{p.fullName}</p>
                    </div>
                    <p className="text-sm text-body leading-relaxed">{p.summary}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {p.technologies.slice(0, 5).map((tech) => (
                        <span key={tech} className="px-2 py-0.5 rounded font-mono text-[11px] surface-elevated text-body">
                          {tech}
                        </span>
                      ))}
                      {p.technologies.length > 5 && (
                        <span className="px-2 py-0.5 rounded font-mono text-[11px] text-dim">
                          +{p.technologies.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-hairline flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    {p.demoUrl && (
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono accent-text hover:underline"
                      >
                        Live Sim <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {p.videoUrl && (
                      <a
                        href={p.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono emerald-text hover:underline"
                      >
                        Video <PlayCircle className="w-3 h-3" />
                      </a>
                    )}
                    {!p.demoUrl && !p.videoUrl && (
                      <span className="text-xs font-mono text-dim">Ongoing Initiative</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(p)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg surface-elevated hover:border-cyan-500/40 text-xs font-medium transition-colors"
                  >
                    Inspect Details <ArrowUpRight className="w-3.5 h-3.5 accent-text" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
