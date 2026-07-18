import { Skill, Experience, Project, Achievement } from './types';

export const SKILLS_DATA: Skill[] = [
  // Languages
  { name: 'C++', category: 'Language', icon: 'Cpu', proficiency: 85, color: '#00599C' },
  { name: 'Java', category: 'Language', icon: 'Code2', proficiency: 80, color: '#5382a1' },
  { name: 'Python', category: 'Language', icon: 'Terminal', proficiency: 75, color: '#3776ab' },
  { name: 'JavaScript', category: 'Language', icon: 'FileCode', proficiency: 90, color: '#f7df1e' },
  { name: 'TypeScript', category: 'Language', icon: 'Layers', proficiency: 82, color: '#3178c6' },
  { name: 'SQL', category: 'Language', icon: 'Database', proficiency: 78, color: '#00758f' },
  { name: 'HTML5 / CSS3', category: 'Language', icon: 'Braces', proficiency: 92, color: '#e34f26' },
  
  // Frameworks
  { name: 'React.js', category: 'Framework', icon: 'Atom', proficiency: 88, color: '#61dafb' },
  { name: 'Node.js', category: 'Framework', icon: 'Activity', proficiency: 80, color: '#339933' },
  { name: 'Express.js', category: 'Framework', icon: 'Server', proficiency: 78, color: '#000000' },
  { name: 'Tailwind CSS', category: 'Framework', icon: 'Palette', proficiency: 95, color: '#06b6d4' },
  { name: 'Bootstrap', category: 'Framework', icon: 'Grid', proficiency: 85, color: '#7952b3' },
  
  // Tools
  { name: 'Git', category: 'Tool / Version Control', icon: 'GitBranch', proficiency: 88, color: '#f05032' },
  { name: 'GitHub', category: 'Tool / Version Control', icon: 'Github', proficiency: 92, color: '#181717' },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 'exp-1',
    role: 'Club President',
    organization: 'Dev Infinity Club',
    period: '2025 - Present',
    details: [
      'Led a thriving community of 500+ student developers at MSU Baroda, fostering a passionate tech-learning environment.',
      'Organized and coordinated 10+ technical workshops, hand-on bootcamps, and open-source contributions drives.',
      'Hosted major inter-college hackathons, designing challenge problems, coordinating judges, and securing sponsorships.',
      'Mentored 100+ junior students in modern web development roadmaps, software architecture, and portfolio building.'
    ],
    skillsUsed: ['Leadership', 'Event Orchestration', 'Public Speaking', 'Community Mentorship', 'Project Coordination'],
    type: 'Club leadership'
  },
  {
    id: 'exp-2',
    role: 'Web Team Member',
    organization: 'Code Vimarsh Club',
    period: '2024 - 2025',
    details: [
      'Designed and developed the interactive platform used for official coding contest registrations and leaderboards.',
      'Collaborated closely with design team to craft a fluid responsive UX, optimizing site speeds by 35% on mobile devices.',
      'Maintained and iterated on web event materials, landing pages, and interactive schedules for active hackathons.',
      'Integrated registration analytics endpoints, allowing core organizers to monitor real-time participant registration stats.'
    ],
    skillsUsed: ['React.js', 'Tailwind CSS', 'Responsive UI/UX Design', 'Git Workflow', 'Collaboration'],
    type: 'Technical'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-1',
    title: 'MSU Campus Connect',
    description: 'A comprehensive educational resource hub designed for computer science engineering students at MSU Baroda. Allows swift access to lecture notes, past papers, exam announcements, and peer-to-peer discussions.',
    longDescription: 'MSU Campus Connect acts as the centralized academic lifesaver for department students. It features local caching, an elegant filterable resource directory, and real-time announcements. Highly optimized for mobile viewing during busy pre-exam prep.',
    tech: ['React.js', 'Tailwind CSS', 'LocalStorage', 'Lucide Icons'],
    category: 'Web Development',
    githubUrl: 'https://github.com/khushishah/msu-campus-connect',
    liveUrl: '#',
    stats: '800+ Monthly active MSU CS Peers'
  },
  {
    id: 'proj-2',
    title: 'MindSync AI Assistant',
    description: 'A thoughtful wellness companion for students dealing with exam stress and academic pressure, powered by client-side Gemini prompts to offer guided focus protocols, relaxing soundscapes, and personal journaling tips.',
    longDescription: 'MindSync AI provides students with positive cognitive exercises. Leveraging local storage to store thoughts securely, it uses structured prompts to offer non-clinical grounding techniques and customizable breathing timers for mental health breaks.',
    tech: ['React.js', 'Tailwind CSS', 'Gemini API', 'Motion Layouts'],
    category: 'AI/ML',
    githubUrl: 'https://github.com/khushishah/mindsync-ai',
    liveUrl: '#',
    stats: 'Winner at Local Dev Innovation Pitch'
  },
  {
    id: 'proj-3',
    title: 'DevSpace Workspace',
    description: 'An interactive browser-based personal study environment with built-in tomato timers, collaborative dynamic task lists, code playgrounds, ambient background sound selectors, and customizable dark presets.',
    longDescription: 'DevSpace integrates daily utility dashboards into one beautiful workspace. It provides a visual canvas for drag-and-drop tasks, beautiful glassmorphic theme transitions, and keyboard shortcuts to manage productive study loops easily.',
    tech: ['TypeScript', 'React.js', 'Tailwind CSS', 'HTML Audio API'],
    category: 'Software Engineering',
    githubUrl: 'https://github.com/khushishah/devspace-workspace',
    liveUrl: '#',
    stats: 'Published on GitHub Pages'
  }
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: 'ach-1',
    title: '1st Runner Up - Vadodara Smart Hackathon',
    subtitle: 'Smart City Initiative Contest',
    date: 'Jan 2025',
    description: 'Designed a real-time transit schedule visualizer for the local municipal bus service, solving major commuter delays.',
    badge: 'Hackathon Silver'
  },
  {
    id: 'ach-2',
    title: 'First-Year Academic Excellence Dean\'s Honor',
    subtitle: 'The Maharaja Sayajirao University Of Baroda',
    date: 'June 2024',
    description: 'Maintained a flawless 9.2 CGPA through intensive courses in Algorithms, Computer Systems, and Mathematics.',
    badge: '9.2 CGPA'
  },
  {
    id: 'ach-3',
    title: 'Code Vimarsh Programming League Finalist',
    subtitle: 'Competitive Coding Contest',
    date: 'Oct 2024',
    description: 'Ranked in the top 10% out of 250+ participants in a 4-hour algorithmic problem-solving sprint.',
    badge: 'Top 10%'
  },
  {
    id: 'ach-4',
    title: 'Dev Infinity Tech Leadership Award',
    subtitle: 'Club Recognition',
    date: 'May 2025',
    description: 'Honored for leading the Dev Infinity Club with extreme dedication, orchestrating peer lectures and community coding.',
    badge: 'Leadership MVP'
  }
];
