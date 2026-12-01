import type { ContactChannel } from '../types/portfolio';

export const contactConfig = {
  headline: 'Have an idea worth building?',
  description:
    "I'm always interested in learning, collaborating, and building meaningful technology with others. Reach out for student projects, tech communities, competitions, or internship conversations.",
};

export const contactChannels: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'maulanaahmadzakaria@gmail.com',
    href: 'mailto:maulanaahmadzakaria@gmail.com',
    isPlaceholder: false,
    actionLabel: 'Send email',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/aresxm',
    href: 'https://github.com/aresxm',
    isPlaceholder: false,
    actionLabel: 'View profile',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Maulana Ahmad Zakaria',
    href: 'https://www.linkedin.com/in/maulana-ahmad-zakaria-069647412/',
    isPlaceholder: false,
    actionLabel: 'Connect',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@maulll.az',
    href: 'https://www.instagram.com/maulll.az/',
    isPlaceholder: false,
    actionLabel: 'Follow',
  },
];
