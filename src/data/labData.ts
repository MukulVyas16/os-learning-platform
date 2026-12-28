export interface SimulatorLink {
  label: string;
  url: string;
}

export interface UnitItem {
  id: number;
  title: string;
  desc: string;
  topics: string[];
  group: string;
  url: string;
  simulators?: SimulatorLink[];
  color: string;
}

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  photo?: string;
  photoPosition?: string;
  accent: string;
}

export const UNITS: UnitItem[] = [
  {
    id: 1,
    title: 'Introduction to Operating Systems',
    desc: 'What an OS does, its structure, system calls and types of operating systems.',
    topics: ['System calls', 'Kernel types', 'Boot process'],
    group: 'Group 1',
    url: 'https://github.com/ayushchouhan241251-stack/Free-space-management.git',
    color: '#2a5bd7',
  },
  {
    id: 2,
    title: 'Process and CPU Scheduling',
    desc: 'Watch processes move through states and compare scheduling algorithms.',
    topics: ['FCFS', 'SJF', 'Round Robin', 'Priority'],
    group: 'Group 2',
    url: 'https://cpu-scheduling-simulator-olive.vercel.app/',
    color: '#1f9d78',
  },
  {
    id: 3,
    title: 'Synchronization and Deadlocks',
    desc: 'Race conditions, semaphores, classic problems and deadlock handling.',
    topics: ['Semaphores', 'Dining philosophers', "Banker's algorithm"],
    group: 'Group 3',
    url: 'https://semaphore-simulator-silk.vercel.app/',
    simulators: [
      {
        label: 'Launch Semaphore Simulator',
        url: 'https://semaphore-simulator-silk.vercel.app/',
      },
      {
        label: 'Launch CPU Scheduling Simulator',
        url: 'https://cpu-scheduling-simulator-olive.vercel.app/',
      },
    ],
    color: '#d9465f',
  },
  {
    id: 4,
    title: 'Memory Management',
    desc: 'Allocation, paging, segmentation and page replacement step by step.',
    topics: ['Paging', 'FIFO', 'LRU', 'Optimal'],
    group: 'Group 4',
    url: 'https://mihika-tiwari.github.io/Demand-paging/',
    simulators: [
      {
        label: 'Launch Demand Paging Simulator',
        url: 'https://mihika-tiwari.github.io/Demand-paging/',
      },
      {
        label: 'Launch Page Replacement Simulator',
        url: 'https://github.com/ayushidoshi15/G10-Page-Replacement-Simulator',
      },
    ],
    color: '#b07d0f',
  },
  {
    id: 5,
    title: 'File Systems and Disk Scheduling',
    desc: 'File allocation methods and disk head movement for each algorithm.',
    topics: ['FCFS', 'SSTF', 'SCAN', 'C-SCAN'],
    group: 'Group 5',
    url: 'https://diskschedulingsimulator.ai.studio',
    color: '#7a4fd1',
  },
];

export const TEAM: TeamMember[] = [
  {
    name: 'Mukul',
    role: 'Portal layout and styling (HTML, CSS)',
    initials: 'MU',
    photo: '/assets/aistudio/image1_2ee15628.jpeg',
    accent: '#6a94ff',
  },
  {
    name: 'Moksha',
    role: 'JavaScript and deployment',
    initials: 'MO',
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_11.33.10_AM_9828cee5.jpeg',
    accent: '#1f9d78',
  },
  {
    name: 'Mitushi',
    role: 'Group coordination and README',
    initials: 'MI',
    photo: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_12.01.07_PM_32c894e0.jpeg',
    photoPosition: '50% 42%',
    accent: '#d9465f',
  },
  {
    name: 'Khushal',
    role: 'Testing and link checking',
    initials: 'KH',
    photo: '/assets/aistudio/imageskhushal.png_55bada99.jpeg',
    accent: '#7a4fd1',
  },
];

export const STEPS = [
  {
    title: 'Choose a unit',
    detail: 'Pick the topic that matches what you are studying.',
  },
  {
    title: 'Enter your own inputs',
    detail: 'Adjust values such as process burst times or page reference strings.',
  },
  {
    title: 'Run the animation',
    detail: 'Watch the algorithm step through and compare with your hand-worked answer.',
  },
];
