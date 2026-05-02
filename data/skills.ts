export interface SkillCategory {
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Framer Motion',
      'Redux',
      'React Query',
    ],
  },
  {
    title: 'Backend & APIs',
    skills: [
      'Node.js',
      'Express.js',
      'Python',
      'FastAPI',
      'Flask',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'REST APIs',
      'GraphQL',
    ],
  },
  {
    title: 'DevOps & Tools',
    skills: [
      'Git',
      'GitHub Actions',
      'Docker',
      'Vercel',
      'AWS',
      'Linux',
      'Nginx',
      'CI/CD',
      'Jest',
      'Playwright',
    ],
  },
  {
    title: 'AI & Automation',
    skills: [
      'TensorFlow',
      'OpenCV',
      'Selenium',
      'Web Scraping',
      'LangChain',
      'OpenAI API',
      'Puppeteer',
      'Cron Jobs',
    ],
  },
]

export const allSkills = skillCategories.flatMap((cat) => cat.skills)
