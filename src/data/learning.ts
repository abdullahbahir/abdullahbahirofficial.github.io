export type LearningStatus = 'planned' | 'ongoing' | 'completed'

export interface LearningItem {
  id: string
  title: string
  description: string
  status: LearningStatus
}

export const learningRoadmap: LearningItem[] = [
  {
    id: 'advanced-java',
    title: 'Java and Advanced Java',
    description:
      'Deepening expertise in modern Java features, concurrency, and JVM performance fundamentals.',
    status: 'ongoing',
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    description: 'Building and scaling backend services with Spring Boot and REST APIs.',
    status: 'ongoing',
  },
  {
    id: 'software-architecture',
    title: 'Software Architecture',
    description: 'Studying architectural patterns for maintainable, scalable systems.',
    status: 'planned',
  },
  {
    id: 'system-design',
    title: 'System Design',
    description: 'Practicing system design fundamentals for distributed, high-availability systems.',
    status: 'planned',
  },
  {
    id: 'ai-engineering',
    title: 'AI Engineering',
    description: 'Exploring AI-assisted development workflows and applied AI engineering practices.',
    status: 'ongoing',
  },
  {
    id: 'devops-cloud',
    title: 'DevOps and Cloud',
    description: 'Strengthening CI/CD pipeline design and cloud deployment fundamentals.',
    status: 'planned',
  },
  {
    id: 'interview-prep',
    title: 'Interview Preparation',
    description: 'Ongoing practice in data structures, algorithms, and system design interviews.',
    status: 'ongoing',
  },
]
