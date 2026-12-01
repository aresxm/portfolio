import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { EngineeringLab } from './components/EngineeringLab';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('maz-theme');
      const nextDark = saved !== 'light';
      setIsDark(nextDark);
      document.documentElement.classList.toggle('dark', nextDark);
    } catch {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const notify = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 3200);
  };

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('maz-theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage restrictions
      }
      notify(next ? 'Switched to dark mode' : 'Switched to light mode');
      return next;
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />
      <main>
        <Hero />
        <About />
        <Projects />
        <EngineeringLab />
        <Experience />
        <Skills />
        <Contact onNotify={notify} />
      </main>
      <Footer />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl surface-card shadow-lg text-xs font-mono border-cyan-500/40"
        >
          <CheckCircle2 className="w-4 h-4 emerald-text shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
