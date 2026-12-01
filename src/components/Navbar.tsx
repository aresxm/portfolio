import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profileData } from '../data/profile';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Lab', href: '#lab' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-hairline backdrop-blur-md bg-[#F8FAFC]/85 dark:bg-[#0B0D10]/85 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5" aria-label={`${profileData.fullName} Home`}>
          <span className="font-mono text-lg font-bold tracking-tight">
            {profileData.wordmark}
            <span className="accent-text">.</span>
          </span>
          <span className="hidden sm:inline-block h-4 w-px bg-slate-300 dark:bg-slate-800" />
          <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-wider text-dim">
            {profileData.cohortBadge}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-sm font-medium text-body hover:text-[var(--text-primary)] rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark and light theme"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg surface-card text-body hover:text-[var(--text-primary)]"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg surface-card text-body hover:text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-hairline bg-[#F8FAFC] dark:bg-[#0B0D10] px-4 py-4">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-body hover:bg-slate-200/60 dark:hover:bg-slate-800/60"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
