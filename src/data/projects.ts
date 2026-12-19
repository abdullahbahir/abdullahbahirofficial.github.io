import { publicPath } from '../lib/paths'

export type ProjectCategory =
  | 'Java Applications'
  | 'Spring Boot Applications'
  | 'React Applications'
  | 'Full-Stack Applications'
  | 'API Development'
  | 'Automation Frameworks'
  | 'DevOps Projects'

export interface Project {
  id: string
  title: string
  description: string
  category: ProjectCategory
  technologies: string[]
  image: string
  githubUrl: string
  liveUrl?: string
  featured: boolean
}

/**
 * PLACEHOLDER PROJECTS.
 * Abdullah did not supply real project details or screenshots yet.
 * Replace the fields below (description, technologies, image,
 * githubUrl, liveUrl) with real project information. Add new entries
 * to this array to publish additional projects — no other files need
 * to change (US-022).
 */
export const projects: Project[] = [
  {
    id: 'automation-framework',
    title: 'Reusable Test Automation Framework',
    description:
      'PLACEHOLDER — Replace with a real description of a reusable Java-based UI and API automation framework built with Playwright/Selenium, TestNG, and CI integration.',
    category: 'Automation Frameworks',
    technologies: ['Java', 'Playwright', 'Selenium', 'TestNG', 'Maven'],
    image: publicPath('/projects/automation-framework.png'),
    githubUrl: 'https://github.com/REPLACE_ME',
    featured: true,
  },
  {
    id: 'spring-boot-service',
    title: 'Spring Boot REST Service',
    description:
      'PLACEHOLDER — Replace with a real description of a Spring Boot backend service exposing REST APIs, including the problem it solves and key design decisions.',
    category: 'Spring Boot Applications',
    technologies: ['Java', 'Spring Boot', 'REST APIs', 'MySQL'],
    image: publicPath('/projects/spring-boot-service.png'),
    githubUrl: 'https://github.com/REPLACE_ME',
    featured: true,
  },
  {
    id: 'react-dashboard',
    title: 'React Dashboard Application',
    description:
      'PLACEHOLDER — Replace with a real description of a React + TypeScript dashboard or UI project, including features and technical highlights.',
    category: 'React Applications',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    image: publicPath('/projects/react-dashboard.png'),
    githubUrl: 'https://github.com/REPLACE_ME',
    featured: true,
  },
  {
    id: 'fullstack-app',
    title: 'Full-Stack Web Application',
    description:
      'PLACEHOLDER — Replace with a real description of an end-to-end application combining a React frontend with a Java/Spring Boot backend.',
    category: 'Full-Stack Applications',
    technologies: ['React', 'Spring Boot', 'REST APIs', 'SQL'],
    image: publicPath('/projects/fullstack-app.png'),
    githubUrl: 'https://github.com/REPLACE_ME',
    featured: false,
  },
  {
    id: 'api-testing-suite',
    title: 'API Testing and Validation Suite',
    description:
      'PLACEHOLDER — Replace with a real description of an API testing project using Rest Assured, Postman, or Karate, including coverage and validation strategy.',
    category: 'API Development',
    technologies: ['Rest Assured', 'Postman', 'Karate', 'Java'],
    image: publicPath('/projects/api-testing-suite.png'),
    githubUrl: 'https://github.com/REPLACE_ME',
    featured: false,
  },
  {
    id: 'cicd-pipeline',
    title: 'CI/CD Pipeline Setup',
    description:
      'PLACEHOLDER — Replace with a real description of a CI/CD pipeline built with Jenkins or GitHub Actions, including build, test, and deployment stages.',
    category: 'DevOps Projects',
    technologies: ['Jenkins', 'GitHub Actions', 'Maven'],
    image: publicPath('/projects/cicd-pipeline.png'),
    githubUrl: 'https://github.com/REPLACE_ME',
    featured: false,
  },
  {
    id: 'java-console-app',
    title: 'Java Console Application',
    description:
      'PLACEHOLDER — Replace with a real description of a core Java application demonstrating object-oriented design and problem solving.',
    category: 'Java Applications',
    technologies: ['Java'],
    image: publicPath('/projects/java-console-app.png'),
    githubUrl: 'https://github.com/REPLACE_ME',
    featured: false,
  },
]

export const projectCategories: ProjectCategory[] = [
  'Java Applications',
  'Spring Boot Applications',
  'React Applications',
  'Full-Stack Applications',
  'API Development',
  'Automation Frameworks',
  'DevOps Projects',
]
