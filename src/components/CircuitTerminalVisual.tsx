import { useState } from 'react';

type TerminalTab = 'whoami' | 'focus' | 'builds' | 'impact';

const SCREENS: Record<TerminalTab, { text: string; type: 'cmd' | 'highlight' | 'emerald' | 'line' }[]> = {
  whoami: [
    { text: '$ whoami', type: 'cmd' },
    { text: 'Maulana Ahmad Zakaria (MAZ.)', type: 'highlight' },
    { text: 'University : UIN Syarif Hidayatullah Jakarta', type: 'line' },
    { text: 'Major      : Informatics Engineering (Class 1E, 2026)', type: 'line' },
    { text: 'Role       : Class Leader & Aspiring Software Developer', type: 'line' },
  ],
  focus: [
    { text: '$ focus --now', type: 'cmd' },
    { text: '[+] Expanding from robotics & IoT into software engineering', type: 'emerald' },
    { text: '    - Web technologies & modern frontend architecture', type: 'line' },
    { text: '    - Embedded systems (ESP32, Arduino) + web dashboards', type: 'line' },
    { text: '    - Exploring AI, cloud computing & digital innovation', type: 'line' },
  ],
  builds: [
    { text: '$ builds --ls', type: 'cmd' },
    { text: '01  AMANAH           [ESP32 + RFID + Color Sensor + Web Sim]', type: 'highlight' },
    { text: '02  WasteWise        [IoT Smart Bin Concept — Binovators]', type: 'line' },
    { text: '03  Sisa Jadi Asa    [FST Organic Composting Initiative]', type: 'emerald' },
  ],
  impact: [
    { text: '$ leadership --log', type: 'cmd' },
    { text: '2026  Class Leader, Informatics Engineering 1E — UIN Jakarta', type: 'highlight' },
    { text: '2025  Co-Head Robotics Talent Division — MAN 5 Jakarta', type: 'line' },
    { text: '      Mentored 47 members · Led 5 JMC 2025 teams (2 podiums)', type: 'emerald' },
    { text: '2024  4th Place Creative Design — Kontes Robot Nusantara', type: 'line' },
  ],
};

const TABS: { id: TerminalTab; label: string }[] = [
  { id: 'whoami', label: 'whoami' },
  { id: 'focus', label: 'focus --now' },
  { id: 'builds', label: 'builds --ls' },
  { id: 'impact', label: 'leadership' },
];

export function CircuitTerminalVisual() {
  const [active, setActive] = useState<TerminalTab>('whoami');

  return (
    <div className="surface-card rounded-2xl overflow-hidden">
      <div className="px-4 py-2.5 border-b border-hairline flex items-center justify-between surface-elevated">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-400/50 dark:bg-slate-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-400/50 dark:bg-slate-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-500/70" />
          <span className="ml-2 font-mono text-[11px] text-dim">maz@workspace:~</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-dim">Interactive</span>
      </div>

      <div className="px-4 pt-3 pb-1 border-b border-hairline/50">
        <svg viewBox="0 0 360 44" className="w-full h-9 text-cyan-500" fill="none" aria-hidden="true">
          <path d="M8 22 H72 L88 10 H164 L178 22 H244 L260 34 H352" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
          <path d="M8 22 H72 L88 10 H164 L178 22 H244 L260 34 H352" stroke="currentColor" strokeWidth="1.5" className="circuit-flow" />
          <circle cx="8" cy="22" r="3" fill="currentColor" />
          <circle cx="126" cy="10" r="3" fill="#10B981" />
          <circle cx="212" cy="22" r="3" fill="currentColor" />
          <circle cx="352" cy="34" r="3" fill="#10B981" />
          <rect x="290" y="7" width="44" height="14" rx="3" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
          <text x="296" y="17" fill="currentColor" fontFamily="JetBrains Mono, monospace" fontSize="8" opacity="0.8">
            ESP32
          </text>
        </svg>
      </div>

      <div className="px-4 pt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Workspace terminal commands">
        {TABS.map((tab) => {
          const isSelected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(tab.id)}
              className={`px-2.5 py-1 rounded font-mono text-[11px] transition-colors ${
                isSelected
                  ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/30'
                  : 'surface-elevated text-body hover:text-[var(--text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="p-4 font-mono text-xs leading-relaxed min-h-[144px]">
        {SCREENS[active].map((line, i) => {
          if (line.type === 'cmd') {
            return (
              <div key={i} className="mb-2 text-[var(--text-primary)] font-semibold">
                {line.text}
                <span className="cursor-blink accent-text ml-1">_</span>
              </div>
            );
          }
          if (line.type === 'highlight') {
            return (
              <div key={i} className="accent-text font-medium">
                {line.text}
              </div>
            );
          }
          if (line.type === 'emerald') {
            return (
              <div key={i} className="emerald-text">
                {line.text}
              </div>
            );
          }
          return (
            <div key={i} className="text-body">
              {line.text}
            </div>
          );
        })}
      </div>
    </div>
  );
}
