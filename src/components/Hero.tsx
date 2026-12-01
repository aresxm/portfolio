import { ArrowDownRight, Cpu, GraduationCap, Terminal } from 'lucide-react';
import { profileData } from '../data/profile';
import { CircuitTerminalVisual } from './CircuitTerminalVisual';

export function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 bg-grid-pattern border-b border-hairline">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full surface-card text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-body">{profileData.statusIndicator}</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-sm sm:text-base accent-text font-medium tracking-tight">
                {profileData.heroGreeting}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.08]">
                Building Ideas Into <span className="accent-text">Real-World</span> Technology.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-body leading-relaxed max-w-2xl">
              {profileData.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-mono text-dim">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 accent-text" />
                {profileData.university}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 emerald-text" />
                {profileData.major} · {profileData.classLabel} ({profileData.cohortYear})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-colors"
              >
                Explore My Work
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg surface-card font-medium text-sm hover:border-cyan-500/50 transition-colors"
              >
                Let&apos;s Connect
                <Terminal className="w-4 h-4 accent-text" />
              </a>
            </div>

            <div className="pt-6 border-t border-hairline flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-dim">Core Direction</span>
              <span className="h-px flex-1 max-w-[40px] bg-slate-300 dark:bg-slate-800" />
              <span className="text-xs sm:text-sm font-medium text-body">{profileData.tagline}</span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="surface-card rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-dim">profile_portrait.frame</span>
                <span className="font-mono text-[11px] emerald-text">
                  {profileData.avatarUrl ? 'LOADED' : 'READY_TO_REPLACE'}
                </span>
              </div>
              <div className="flex items-center gap-4">
                {profileData.avatarUrl ? (
                  <img
                    src={profileData.avatarUrl}
                    alt={profileData.fullName}
                    loading="eager"
                    className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl object-cover border border-hairline"
                  />
                ) : (
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl surface-elevated overflow-hidden flex flex-col items-center justify-center border border-dashed border-cyan-500/40">
                    <svg className="absolute inset-0 w-full h-full opacity-25" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                      <path d="M0 30H120M0 60H120M0 90H120M30 0V120M60 0V120M90 0V120" stroke="currentColor" strokeWidth="0.6" />
                      <circle cx="60" cy="60" r="38" stroke="#22D3EE" strokeWidth="0.9" strokeDasharray="4 4" />
                    </svg>
                    <span className="relative font-mono text-xl font-bold tracking-tight accent-text">
                      {profileData.wordmark}
                    </span>
                    <span className="relative font-mono text-[9px] text-dim mt-0.5">photo slot</span>
                  </div>
                )}

                <div className="min-w-0 space-y-1.5">
                  <h2 className="font-semibold text-base truncate">{profileData.fullName}</h2>
                  <p className="text-xs text-body leading-snug">{profileData.identity}</p>
                  <div className="pt-1 flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 font-mono text-[10px]">
                      Class Leader 1E
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono text-[10px]">
                      Maker &amp; Builder
                    </span>
                  </div>
                </div>
              </div>
              {!profileData.avatarUrl && (
                <p className="mt-3 pt-3 border-t border-hairline text-[11px] font-mono text-dim">
                  Drop your photo at <span className="text-[var(--text-primary)]">public/images/profile.jpg</span> &amp; set{' '}
                  <span className="accent-text">avatarUrl</span> in <span className="text-[var(--text-primary)]">src/data/profile.ts</span>.
                </p>
              )}
            </div>

            <CircuitTerminalVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
