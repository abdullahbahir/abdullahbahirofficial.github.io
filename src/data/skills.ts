export interface SkillCategory {
  id: string
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: ['Java', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: ['Spring Boot', 'REST APIs'],
  },
  {
    id: 'testing',
    title: 'Testing',
    skills: ['Playwright', 'Selenium', 'Cucumber', 'JUnit', 'TestNG'],
  },
  {
    id: 'api-tools',
    title: 'API Tools',
    skills: ['Rest Assured', 'Postman', 'Karate'],
  },
  {
    id: 'devops',
    title: 'DevOps',
    skills: ['Jenkins', 'GitHub Actions', 'Maven'],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['Oracle', 'MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: ['Git', 'GitHub', 'IntelliJ IDEA', 'Jira'],
  },
  {
    id: 'ai-assisted',
    title: 'AI-Assisted Development',
    skills: ['GitHub Copilot', 'Claude'],
  },
]
