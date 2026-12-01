import { Bot, Code2, Cpu, Globe, Layers, Sparkles, Users } from 'lucide-react';
import { skillsData } from '../data/skills';

const ICONS = {
  cpu: Cpu,
  bot: Bot,
  code: Code2,
  globe: Globe,
  sparkles: Sparkles,
  layers: Layers,
  users: Users,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest emerald-text mb-2">05 / Skills &amp; Technologies</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Confirmed Stack &amp; Active Learning Areas</h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 text-body">
              <span className="w-2 h-2 rounded-full bg-cyan-400" /> Hands-On / Confirmed
            </span>
            <span className="inline-flex items-center gap-1.5 text-body">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> Actively Exploring
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillsData.map((group) => {
            const Icon = ICONS[group.icon];
            return (
              <div key={group.category} className="surface-card rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg surface-elevated flex items-center justify-center">
                    <Icon className="w-4 h-4 accent-text" />
                  </div>
                  <h3 className="font-semibold text-sm">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    if (skill.status === 'confirmed') {
                      return (
                        <span key={skill.name} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md surface-elevated text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          {skill.name}
                        </span>
                      );
                    }
                    if (skill.status === 'exploring') {
                      return (
                        <span key={skill.name} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md surface-elevated text-xs text-body">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          {skill.name}
                        </span>
                      );
                    }
                    return (
                      <span key={skill.name} className="inline-flex items-center px-2.5 py-1 rounded-md border border-dashed border-hairline font-mono text-[11px] text-dim">
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
