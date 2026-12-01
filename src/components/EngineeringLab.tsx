import { useState } from 'react';
import { experimentsData, labCategories } from '../data/experiments';
import type { LabCategory } from '../types/portfolio';

export function EngineeringLab() {
  const [activeCategory, setActiveCategory] = useState<LabCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? experimentsData
      : experimentsData.filter((item) => item.category === activeCategory);

  return (
    <section id="lab" className="py-20 lg:py-24 border-b border-hairline bg-grid-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest emerald-text mb-2">03 / Engineering Lab</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Technical Experiments &amp; Lab Notebook</h2>
          </div>
          <p className="text-sm text-body max-w-md">
            Smaller explorations, hardware bench notes, and ongoing university learning tracks. Add new logs anytime in{' '}
            <code className="font-mono text-xs accent-text">src/data/experiments.ts</code>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter engineering lab experiments">
          {labCategories.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'surface-card text-body hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((exp) => (
            <article key={exp.id} className="surface-card rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs accent-text font-semibold">{exp.id}</span>
                  <span className="px-2 py-0.5 rounded font-mono text-[10px] surface-elevated text-body">
                    {exp.status}
                  </span>
                </div>
                <h3 className="font-semibold text-base mb-2 leading-snug">{exp.title}</h3>
                <p className="text-sm text-body leading-relaxed">{exp.summary}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-hairline flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-dim">{exp.category}</span>
                <span className="text-[11px] text-dim truncate max-w-[55%]" title={exp.note}>
                  {exp.note}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
