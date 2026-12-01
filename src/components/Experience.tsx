import { experienceData } from '../data/experience';

export function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest accent-text mb-2">
              04 / Experience &amp; Leadership
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Mentorship, Competitions &amp; Campus Roles
            </h2>
          </div>
          <p className="font-mono text-xs text-dim">Verified roles &amp; competition milestones</p>
        </div>

        <div className="relative space-y-6 before:hidden sm:before:block before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-slate-300 dark:before:bg-slate-800">
          {experienceData.map((item, idx) => (
            <article key={item.role} className="relative sm:pl-14">
              <div
                className={`hidden sm:flex absolute left-0 top-5 w-10 h-10 rounded-full surface-card items-center justify-center font-mono text-xs font-semibold ${
                  idx === 0 ? 'accent-text border-cyan-500/40' : 'emerald-text'
                }`}
              >
                0{idx + 1}
              </div>
              <div className="surface-card rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <p className="font-mono text-xs accent-text mb-1">{item.type}</p>
                    <h3 className="text-lg font-bold tracking-tight">{item.role}</h3>
                    <p className="text-sm text-body font-medium">{item.organization}</p>
                  </div>
                  <span className="self-start sm:self-center px-3 py-1 rounded-full surface-elevated font-mono text-xs text-body shrink-0">
                    {item.period}
                  </span>
                </div>
                <ul className="space-y-2 pt-2 border-t border-hairline">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-body">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
