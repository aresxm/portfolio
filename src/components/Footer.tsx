import { ArrowUp } from 'lucide-react';
import { profileData } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-hairline py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-dim font-mono">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[var(--text-primary)]">
            {profileData.wordmark}
            <span className="accent-text">.</span>
          </span>
          <span>— {profileData.fullName}</span>
        </div>
        <p>{profileData.tagline}</p>
        <a href="#home" className="hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition-colors">
          Back to top <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
