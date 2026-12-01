import type { SkillGroup } from '../types/portfolio';

// Only confirmed skills & explicitly stated exploration areas are listed.
// No arbitrary percentage bars. Add new languages/tools as you learn them!
export const skillsData: SkillGroup[] = [
  {
    category: 'IoT & Embedded Systems',
    icon: 'cpu',
    items: [
      { name: 'ESP32', status: 'confirmed' },
      { name: 'TCS3200 Color Sensor', status: 'confirmed' },
      { name: 'RFID RC522', status: 'confirmed' },
      { name: 'LCD I2C', status: 'confirmed' },
    ],
  },
  {
    category: 'Robotics & Hardware',
    icon: 'bot',
    items: [
      { name: 'Hardware Integration', status: 'confirmed' },
      { name: 'Prototype Development', status: 'confirmed' },
      { name: 'Servo Motors & Actuators', status: 'confirmed' },
      { name: 'LED & Buzzer Indicators', status: 'confirmed' },
      { name: 'Robotics Lab Inventory', status: 'confirmed' },
    ],
  },
  {
    category: 'Programming & Software Development',
    icon: 'code',
    items: [
      { name: 'Software Engineering Fundamentals', status: 'exploring' },
      { name: 'Embedded System Logic', status: 'confirmed' },
      { name: '+ Add languages in skills.ts', status: 'placeholder' },
    ],
  },
  {
    category: 'Web Development',
    icon: 'globe',
    items: [
      { name: 'Web Technologies', status: 'exploring' },
      { name: 'Monitoring Dashboard Concepts', status: 'confirmed' },
      { name: '+ Add frameworks in skills.ts', status: 'placeholder' },
    ],
  },
  {
    category: 'AI & Machine Learning',
    icon: 'sparkles',
    items: [
      { name: 'Artificial Intelligence Exploration', status: 'exploring' },
      { name: 'AI-Assisted Creative Workflows', status: 'exploring' },
      { name: '+ Add ML tools as learned', status: 'placeholder' },
    ],
  },
  {
    category: 'Tools & Workflow',
    icon: 'layers',
    items: [
      { name: 'Cloud Computing (Exploring)', status: 'exploring' },
      { name: 'Digital Editing & Visuals', status: 'confirmed' },
      { name: '+ Add Git / IDE tools in skills.ts', status: 'placeholder' },
    ],
  },
  {
    category: 'Leadership & Collaboration',
    icon: 'users',
    items: [
      { name: 'Teaching & Mentoring (47 Members)', status: 'confirmed' },
      { name: 'Curriculum & Training Coordination', status: 'confirmed' },
      { name: 'Competition Team Leadership', status: 'confirmed' },
      { name: 'Class Coordination (IF-1E)', status: 'confirmed' },
    ],
  },
];
