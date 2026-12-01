import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'amanah',
    number: 'PROJECT 01',
    title: 'AMANAH',
    fullName: 'Automated Monitoring of Amal with Networked Analytics for Humanity',
    category: 'IoT & Robotics Prototype',
    status: 'Prototype · Simulation Live',
    statusTone: 'emerald',
    summary:
      'A smart charity/infaq box prototype designed to help automate donation recognition and monitoring, paired with a web-based monitoring dashboard simulation.',
    technologies: [
      'ESP32',
      'TCS3200 Color Sensor',
      'RFID RC522',
      'Servo Motor',
      'LCD I2C',
      'LED Indicators',
      'Buzzer',
      'Web Monitoring Dashboard Simulation',
    ],
    demoUrl: 'https://simulasi-charity-box.vercel.app/',
    videoUrl: 'https://vt.tiktok.com/ZSsH6yCv9/',
    githubUrl: '',
    imageUrl: '',
    schematicType: 'amanah',
    details: {
      problemStatement:
        'Traditional charity/infaq boxes rely on manual counting and periodic physical checks, making transparent, timely monitoring difficult for organizers.',
      overview:
        'AMANAH combines embedded hardware sensing with networked dashboard monitoring to explore automated donation recognition, user feedback via LCD/LED/buzzer, and remote visibility.',
      contribution:
        'Hardware integration, system concept development, and robotics project development.',
      process:
        'Designed the sensor and actuator architecture around an ESP32 microcontroller, integrated color sensing (TCS3200), RFID access (RC522), servo actuation, and local status indicators, alongside a web dashboard simulation.',
      challenges:
        '[Editable placeholder — add specific calibration, sensor accuracy, or hardware integration lessons in src/data/projects.ts.]',
      imageNote:
        'Replace schematic placeholder with prototype photos or dashboard screenshots in public/images/projects/amanah.jpg.',
    },
  },
  {
    id: 'wastewise',
    number: 'PROJECT 02',
    title: 'WasteWise',
    fullName: 'Smart Waste-Sorting Bin with Reward Mechanism',
    category: 'IoT / Smart Environment',
    status: 'Concept & Prototype · Binovators Team',
    statusTone: 'cyan',
    summary:
      'A smart waste-sorting bin concept featuring a reward mechanism designed to encourage responsible waste disposal habits. Developed collaboratively as part of the Binovators team.',
    technologies: [
      'IoT Concept',
      'Smart Environment',
      'Hardware Prototyping',
      'Team Collaboration (Binovators)',
    ],
    demoUrl: '',
    videoUrl: 'https://vt.tiktok.com/ZSsH6MW8g/',
    githubUrl: '',
    imageUrl: '',
    schematicType: 'wastewise',
    details: {
      problemStatement:
        'Improper waste sorting often stems from low user engagement and lack of immediate positive feedback at the point of disposal.',
      overview:
        'WasteWise explores how an IoT-enabled sorting bin paired with a reward mechanism can incentivize consistent waste separation. Presented transparently as a team prototype/concept rather than a commercially deployed product.',
      contribution:
        'Developed as part of the Binovators team. [Editable placeholder — specify your exact role on the Binovators team in src/data/projects.ts.]',
      process:
        '[Editable placeholder — document your ideation, sorting flow, and prototyping milestones.]',
      challenges:
        '[Editable placeholder — add technical or design lessons learned with the Binovators team.]',
      imageNote:
        'Add concept diagrams or team prototype photos in public/images/projects/wastewise.jpg.',
    },
  },
  {
    id: 'sisa-jadi-asa',
    number: 'PROJECT 03',
    title: 'Sisa Jadi Asa',
    fullName: 'Organic Waste to Compost Community Initiative',
    category: 'Community Innovation / Sustainability',
    status: 'Ongoing Initiative · FST',
    statusTone: 'emerald',
    summary:
      'A community service initiative focused on processing organic waste into compost, starting with a small-scale implementation at the Faculty of Science and Technology (FST).',
    technologies: [
      'Community Innovation',
      'Sustainability',
      'Organic Composting',
      'Campus Initiative',
    ],
    demoUrl: '',
    videoUrl: '',
    githubUrl: '',
    imageUrl: '',
    schematicType: 'compost',
    details: {
      problemStatement:
        'Organic waste generated in campus environments frequently goes unprocessed instead of being converted into useful compost.',
      overview:
        'Sisa Jadi Asa is an ongoing community service initiative piloting small-scale organic waste composting at the Faculty of Science and Technology (FST), focused on practical sustainability and campus participation.',
      contribution:
        '[Editable placeholder — add your specific coordination, technical, or field responsibilities in src/data/projects.ts.]',
      process:
        'Started with a small-scale campus implementation at FST to test practical organic waste collection and composting workflows.',
      challenges:
        'Ongoing initiative — field observations, iteration notes, and measurable outcomes will be documented as the program progresses.',
      imageNote:
        'Add documentation photos from the FST implementation in public/images/projects/sisa-jadi-asa.jpg.',
    },
  },
];
