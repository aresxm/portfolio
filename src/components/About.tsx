import { BookOpen, Users, Wrench } from 'lucide-react';
import { profileData } from '../data/profile';

const ICONS = {
  wrench: Wrench,
  book: BookOpen,
  users: Users,
};

export function About() {
  return (
    <section id="about" className="py-20 lg:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest accent-text mb-2">01 / About Me</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              From Robotics Benches to Software Systems
            </h2>
          </div>
          <p className="font-mono text-xs text-dim">Curious · Hands-On · Collaborative</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          <div className="lg:col-span-5 space-y-4 text-body leading-relaxed">
            {profileData.aboutParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {profileData.dimensions.map((dim) => {
              const Icon = ICONS[dim.icon];
              return (
                <article key={dim.title} className="surface-card rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center mb-4 ${
                        dim.tone === 'emerald' ? 'bg-emerald-500/10' : 'bg-cyan-500/10'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${dim.tone === 'emerald' ? 'emerald-text' : 'accent-text'}`} />
                    </div>
                    <h3 className="font-semibold text-base mb-2">{dim.title}</h3>
                    <p className="text-sm text-body leading-relaxed">{dim.description}</p>
                  </div>
                  <p className="font-mono text-[11px] text-dim mt-4 pt-3 border-t border-hairline">
                    {dim.footerLabel}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profileData.snapshot.map((item) => (
            <div key={item.label} className="surface-elevated rounded-xl p-4">
              <p
                className={`font-mono text-[11px] uppercase tracking-wider mb-1.5 ${
                  item.tone === 'emerald' ? 'emerald-text' : 'accent-text'
                }`}
              >
                {item.label}
              </p>
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="text-xs text-body mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
