export interface ExperienceEntry {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  technologies: string[]
  highlights: string[]
}

export const experience: ExperienceEntry[] = [
  {
    id: 'jpmorgan',
    company: 'JPMorgan Chase & Co.',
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
  {
    id: 'comerica',
    company: 'Comerica Bank',
    position: 'Test Automation Engineer',
    startDate: 'June 2020',
    endDate: 'June 2023',
    technologies: [
      'Java',
      'Selenium',
      'Cucumber',
      'TestNG',
      'Maven',
      'Jenkins',
      'SQL',
    ],
    highlights: [
      'Built and maintained automated test suites using Java and Selenium.',
      'Implemented behavior-driven test scenarios with Cucumber and TestNG.',
      'Managed build and dependency workflows with Maven and Jenkins CI pipelines.',
      'Performed API testing and SQL-based data validation to ensure data integrity.',
    ],
  },
]
