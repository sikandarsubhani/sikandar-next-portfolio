export interface Experience {
  id: string
  title: string
  company: string
  location?: string
  period: string
  description: string
  highlights?: string[]
  type: 'work' | 'education'
}

export const experiences: Experience[] = [
  {
    id: 'jfreaks',
    title: 'Full-Stack Developer',
    company: 'JFREAKS',
    location: 'Remote',
    period: 'Jan 2025 – Present',
    description: 'Building and maintaining apifreaks.com, a comprehensive API marketplace platform. Responsible for full-stack development, from designing UI/UX to implementing backend services.',
    highlights: [
      'Developed 15+ RESTful APIs for the platform',
      'Built 50+ reusable React components',
      'Implemented authentication and payment systems',
    ],
    type: 'work',
  },
  {
    id: 'webotist',
    title: 'Web Developer',
    company: 'Webotist Technologies Ltd',
    location: 'UK (Remote)',
    period: 'Jan 2024 – Feb 2025',
    description: 'Worked with UK-based clients on various web development projects, from e-commerce platforms to corporate websites.',
    highlights: [
      'Migrated 3 legacy projects to modern tech stack',
      'Improved site performance by 40%',
      'Collaborated with international team across timezones',
    ],
    type: 'work',
  },
  {
    id: 'university',
    title: 'Bachelor of Science in Computer Science',
    company: 'University of Lahore',
    location: 'Lahore, Pakistan',
    period: 'Oct 2020 – Jul 2024',
    description: 'Completed BSCS with focus on software engineering and machine learning. Thesis project: AI Skincare Recommendation System.',
    highlights: [
      'Completed Harvard CS50X certification',
      'Led university coding club',
      'Published thesis on AI in healthcare',
    ],
    type: 'education',
  },
]
