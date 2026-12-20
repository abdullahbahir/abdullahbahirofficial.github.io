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
  githubUrl?: string
  liveUrl?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'afghan-bazar',
    title: 'Afghan Bazar – Online Marketplace',
    description:
      'An online marketplace designed to connect buyers and sellers in Afghanistan. The platform aims to simplify online shopping, product discovery, and local business transactions.',
    category: 'Full-Stack Applications',
    technologies: ['React', 'TypeScript', 'Spring Boot', 'REST APIs'],
    image: publicPath('/projects/afghan-bazar.png'),
    featured: true,
  },
  {
    id: 'raha-restaurant',
    title: 'Raha Restaurant Management System',
    description:
      'A restaurant management application designed to streamline restaurant operations, manage orders, organize menu items, and improve day-to-day business processes.',
    category: 'Full-Stack Applications',
    technologies: ['Java', 'Spring Boot', 'React', 'MySQL'],
    image: publicPath('/projects/raha-restaurant.png'),
    featured: true,
  },
  {
    id: 'raha-food',
    title: 'RahaFood – Food Ordering Platform',
    description:
      'A food ordering application that provides customers with a convenient way to explore food options, place orders, and manage their ordering experience.',
    category: 'Full-Stack Applications',
    technologies: ['React', 'TypeScript', 'Spring Boot', 'REST APIs'],
    image: publicPath('/projects/raha-food.png'),
    featured: true,
  },
  {
    id: 'stock-ai',
    title: 'StockAI – AI-Powered Stock Analysis',
    description:
      'An AI-focused stock market application designed to analyze stock market information and provide intelligent insights to support financial research and decision-making.',
    category: 'React Applications',
    technologies: ['React', 'TypeScript', 'Python', 'REST APIs'],
    image: publicPath('/projects/stock-ai.png'),
    featured: true,
  },
  {
    id: 'karate-framework',
    title: 'KarateFramework – API Automation Framework',
    description:
      'A reusable API test automation framework built with Karate. Designed to simplify REST API testing, support automated validations, and improve test organization and maintainability.',
    category: 'Automation Frameworks',
    technologies: ['Java', 'Karate', 'REST APIs', 'Maven'],
    image: publicPath('/projects/karate-framework.png'),
    featured: false,
  },
  {
    id: 'tek-bdd-framework',
    title: 'TEK-BddFramework – BDD Automation Framework',
    description:
      'A behavior-driven development (BDD) test automation framework designed to organize automated tests using readable scenarios, reusable components, and structured test execution.',
    category: 'Automation Frameworks',
    technologies: ['Java', 'Cucumber', 'Selenium', 'Maven'],
    image: publicPath('/projects/tek-bdd-framework.png'),
    featured: false,
  },
  {
    id: 'spring-microservices',
    title: 'Spring Microservices – Backend Architecture',
    description:
      'A Java Spring Boot microservices project demonstrating modular backend development, service separation, REST API communication, and scalable application architecture.',
    category: 'Spring Boot Applications',
    technologies: ['Java', 'Spring Boot', 'Microservices', 'REST APIs'],
    image: publicPath('/projects/spring-microservices.png'),
    featured: false,
  },
  {
    id: 'maskan',
    title: 'Maskan – Property Management Platform',
    description:
      'A real estate application designed to help users explore residential and commercial properties, browse property listings, and access property-related information.',
    category: 'Full-Stack Applications',
    technologies: ['React', 'TypeScript', 'Spring Boot', 'REST APIs'],
    image: publicPath('/projects/maskan.png'),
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
