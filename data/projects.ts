export interface Project {
  id: string
  title: string
  description: string
  category: string
  tech: string[]
  links?: {
    live?: string
    github?: string
  }
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'apifreaks',
    title: 'apifreaks.com',
    description: 'A comprehensive API marketplace platform offering developer-friendly APIs for various use cases. Built the entire frontend and contributed to backend architecture.',
    category: 'WORK',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    links: {
      live: 'https://apifreaks.com',
    },
    featured: true,
  },
  {
    id: 'linkedin-post-manager',
    title: 'AF LinkedIn Post Manager',
    description: 'Internal tool for scheduling and managing LinkedIn posts with analytics tracking and team collaboration features.',
    category: 'WORK TOOL',
    tech: ['React', 'Node.js', 'MongoDB', 'LinkedIn API'],
  },
  {
    id: 'ai-skincare',
    title: 'AI Skincare Recommendation System',
    description: 'Machine learning-powered application that analyzes skin conditions and provides personalized skincare recommendations. Bachelor thesis project.',
    category: 'AI/ML',
    tech: ['Python', 'TensorFlow', 'Flask', 'React', 'OpenCV'],
    links: {
      github: 'https://github.com/sikandarsubhani',
    },
  },
  {
    id: 'lesco-autobill',
    title: 'LESCO AutoBill Reminder',
    description: 'Automated system that fetches electricity bills from LESCO portal and sends timely reminders via WhatsApp and email.',
    category: 'AUTOMATION',
    tech: ['Python', 'Selenium', 'Twilio', 'Cron'],
    links: {
      github: 'https://github.com/sikandarsubhani',
    },
  },
  {
    id: 'whatsapp-stats',
    title: 'WhatsApp Chat Statistics',
    description: 'Analytics tool that parses WhatsApp chat exports and generates detailed statistics, visualizations, and insights about messaging patterns.',
    category: 'SIDE PROJECT',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Streamlit'],
    links: {
      github: 'https://github.com/sikandarsubhani',
    },
  },
  {
    id: 'jobtracker',
    title: 'JobTracker Chrome Extension',
    description: 'Browser extension for tracking job applications, managing interview schedules, and organizing job search workflow.',
    category: 'CHROME EXT',
    tech: ['JavaScript', 'Chrome APIs', 'HTML/CSS'],
    links: {
      github: 'https://github.com/sikandarsubhani',
    },
  },
  {
    id: 'chess-console',
    title: 'Chess Console Game',
    description: 'Fully functional chess game playable in terminal with move validation, check/checkmate detection, and game history.',
    category: 'SIDE PROJECT',
    tech: ['C++', 'OOP'],
    links: {
      github: 'https://github.com/sikandarsubhani',
    },
  },
  {
    id: 'directory-sync',
    title: 'Directory Synchronizer',
    description: 'Desktop application for real-time two-way directory synchronization with conflict resolution and scheduling.',
    category: 'DESKTOP APP',
    tech: ['Python', 'Tkinter', 'Watchdog'],
    links: {
      github: 'https://github.com/sikandarsubhani',
    },
  },
  {
    id: 'pdf-suite',
    title: 'PDF Manipulation Suite',
    description: 'Collection of tools for merging, splitting, compressing, and watermarking PDF documents with batch processing support.',
    category: 'WORK',
    tech: ['Python', 'PyPDF2', 'FastAPI'],
  },
  {
    id: 'dns-email-tools',
    title: 'DNS & Email Security Tools',
    description: 'Suite of tools for DNS record validation, SPF/DKIM/DMARC checking, and email deliverability analysis.',
    category: 'WORK',
    tech: ['Node.js', 'DNS APIs', 'React'],
  },
]
