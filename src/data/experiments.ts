import type { ExperimentItem, LabCategory } from '../types/portfolio';

export const labCategories: LabCategory[] = [
  'All',
  'IoT & Embedded Systems',
  'Robotics',
  'Software Development',
  'AI & Machine Learning',
];

export const experimentsData: ExperimentItem[] = [
  {
    id: 'EXP-01',
    title: 'ESP32 Sensor Fusion & I2C Bus Architecture',
    category: 'IoT & Embedded Systems',
    status: 'Hardware Bench',
    summary:
      'Combining multiple peripherals (TCS3200 color sensing, RFID RC522, I2C LCD, servo, and buzzer) cleanly on a single microcontroller build.',
    note: 'Derived from AMANAH prototyping workflow.',
  },
  {
    id: 'EXP-02',
    title: 'Web Dashboard Simulation for Hardware Telemetry',
    category: 'Software Development',
    status: 'Active Exploration',
    summary:
      'Bridging physical prototype concepts with browser-based monitoring interfaces so hardware state can be visualized and tested early.',
    note: 'Connected to AMANAH web dashboard simulation.',
  },
  {
    id: 'EXP-03',
    title: 'Smart Sorting Logic & Incentive Prototypes',
    category: 'Robotics',
    status: 'Concept Lab',
    summary:
      'Exploring sensor-driven sorting mechanisms and reward feedback loops for responsible waste management prototypes.',
    note: 'Explored with the Binovators team.',
  },
  {
    id: 'EXP-04',
    title: 'Foundations of AI & Machine Learning',
    category: 'AI & Machine Learning',
    status: 'Learning Track',
    summary:
      'Documenting university coursework, experiments, and small practical prototypes as I explore artificial intelligence alongside software engineering.',
    note: 'Editable lab slot — log notebooks & mini-experiments here.',
  },
  {
    id: 'EXP-05',
    title: 'Next Lab Entry — Ready to Document',
    category: 'Software Development',
    status: 'Template Slot',
    summary:
      'Add your next university coding assignment, cloud experiment, or robotics test by appending one object to src/data/experiments.ts.',
    note: 'Designed for continuous updates throughout university.',
  },
];
