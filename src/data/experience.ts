export interface ExperienceEntry {
  id: string
  position: string
  startDate: string
  endDate: string
  technologies: string[]
  highlights: string[]
}

export const experience: ExperienceEntry[] = [
  {
    id: 'current-role',
    position: 'Associate Software Engineer',
    startDate: 'July 2023',
    endDate: 'Present',
    technologies: [
      'Java',
      'Playwright',
      'Selenium',
      'REST APIs',
      'CI/CD',
      'Agile',
    ],
    highlights: [
      'Develop software solutions using Java and modern software engineering practices.',
      'Build and maintain Playwright and Selenium automation suites for web applications.',
      'Design reusable, maintainable automation frameworks adopted across multiple teams.',
      'Perform API and application testing to validate functionality and reliability.',
      'Collaborate within Agile teams and contribute to CI/CD delivery pipelines.',
    ],
  },
]
