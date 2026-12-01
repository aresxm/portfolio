import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { contactChannels, contactConfig } from '../data/contact';

const ICONS = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

interface ContactProps {
  onNotify: (msg: string) => void;
}

export function Contact({ onNotify }: ContactProps) {
  const emailChannel = contactChannels.find((c) => c.id === 'email');

  const handleCopy = (value: string, label: string, isPlaceholder: boolean) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    onNotify(
      isPlaceholder
        ? `${label} placeholder copied — update src/data/contact.ts with your real info.`
        : `${label} copied to clipboard.`
    );
  };

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="surface-card rounded-2xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs uppercase tracking-widest accent-text">06 / Contact</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{contactConfig.headline}</h2>
              <p className="text-base text-body leading-relaxed">{contactConfig.description}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                {emailChannel?.href ? (
                  <a
                    href={emailChannel.href}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-colors"
                  >
                    <Mail className="w-4 h-4" /> Send an Email
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(emailChannel?.value || 'your.email@example.com', 'Email', true)
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-colors"
                  >
                    <Mail className="w-4 h-4" /> Copy Email Placeholder
                  </button>
                )}
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg surface-elevated font-medium text-sm hover:border-cyan-500/40 transition-colors"
                >
                  Review Projects
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {contactChannels.map((ch) => {
                const Icon = ICONS[ch.id];
                if (ch.href && !ch.isPlaceholder) {
                  return (
                    <a
                      key={ch.id}
                      href={ch.href}
                      target={ch.id === 'email' ? undefined : '_blank'}
                      rel={ch.id === 'email' ? undefined : 'noopener noreferrer'}
                      className="surface-elevated rounded-xl p-4 hover:border-cyan-500/40 transition-colors flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-8 h-8 rounded-lg surface-card flex items-center justify-center">
                          <Icon className="w-4 h-4 accent-text" />
                        </div>
                        <span className="font-mono text-[10px] accent-text">Open</span>
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-dim">{ch.label}</p>
                        <p className="text-sm font-medium mt-0.5 break-all">{ch.value}</p>
                      </div>
                    </a>
                  );
                }

                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleCopy(ch.value, ch.label, ch.isPlaceholder)}
                    className="text-left surface-elevated rounded-xl p-4 hover:border-cyan-500/40 transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-lg surface-card flex items-center justify-center">
                        <Icon className="w-4 h-4 accent-text" />
                      </div>
                      <span className="font-mono text-[10px] text-dim">{ch.actionLabel}</span>
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-dim">{ch.label}</p>
                      <p className="text-sm font-medium mt-0.5 break-all">{ch.value}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
