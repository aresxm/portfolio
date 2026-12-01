import type { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  fullName: 'Maulana Ahmad Zakaria',
  wordmark: 'MAZ',
  cohortBadge: 'IF-1E · 2026',
  identity: 'Informatics Engineering Student · Aspiring Software Developer · IoT & Technology Enthusiast',
  university: 'UIN Syarif Hidayatullah Jakarta',
  major: 'Informatics Engineering',
  classLabel: 'Class 1E',
  cohortYear: '2026',
  leadershipTitle: 'Class Leader of Informatics Engineering 1E',
  tagline: 'From Robotics to Software. From Ideas to Impact.',
  statusIndicator: 'Open to collaboration & learning opportunities',
  heroGreeting: "Hi, I'm Maulana Ahmad Zakaria.",
  heroHeadline: 'Building Ideas Into Real-World Technology.',
  heroDescription:
    'Informatics Engineering student exploring software development, IoT, robotics, and emerging technologies. Passionate about learning, building, and creating meaningful solutions.',
  // To add your real photo: place it at public/images/profile.jpg and change null to './images/profile.jpg'
  avatarUrl: './images/profile.jpg',
  aboutParagraphs: [
    'My journey in technology started with robotics and hands-on engineering during high school — wiring sensors, debugging prototypes, teaching younger members, and coordinating teams for competitions.',
    'Today, as an Informatics Engineering student at UIN Syarif Hidayatullah Jakarta, I am expanding that hardware-first curiosity into software development, web technologies, artificial intelligence, cloud computing, and digital innovation.',
    'I enjoy learning by building: experimenting with new tools, solving practical problems, contributing to campus communities, and turning ideas into tangible prototypes that can provide value to others.',
  ],
  dimensions: [
    {
      title: 'The Builder',
      description:
        'Designing and assembling software interfaces, robotics builds, and embedded hardware prototypes from concept to working demo.',
      footerLabel: 'Hardware + Software',
      icon: 'wrench',
      tone: 'cyan',
    },
    {
      title: 'The Learner',
      description:
        'Continuously exploring computer science fundamentals, modern web development, AI, and cloud technologies through active experimentation.',
      footerLabel: 'Continuous Growth',
      icon: 'book',
      tone: 'emerald',
    },
    {
      title: 'The Leader',
      description:
        'Teaching robotics, coordinating competition teams, managing training resources, and serving as Class Leader for Informatics Engineering 1E.',
      footerLabel: 'Community & Teams',
      icon: 'users',
      tone: 'cyan',
    },
  ],
  snapshot: [
    {
      label: 'Education',
      title: 'UIN Syarif Hidayatullah Jakarta',
      detail: 'Informatics Engineering · Class 1E, Cohort 2026',
      tone: 'cyan',
    },
    {
      label: 'Current Interests',
      title: 'Software, AI, IoT & Robotics',
      detail: 'Web tech, cloud computing, and practical tech innovation',
      tone: 'cyan',
    },
    {
      label: 'Technical Focus',
      title: 'Prototyping & Web Systems',
      detail: 'Connecting embedded hardware with clean web dashboards',
      tone: 'emerald',
    },
    {
      label: 'Working Philosophy',
      title: 'Build, Learn, Share Value',
      detail: 'Start small, test with real hardware/code, iterate openly',
      tone: 'emerald',
    },
  ],
};
