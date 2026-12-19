export interface EducationEntry {
  id: string
  institution: string
  degree: string
  status: string
}

export const education: EducationEntry[] = [
  {
    id: 'regis',
    institution: 'Regis University',
    degree: 'M.S. in Software Engineering',
    status: 'REPLACE_ME (e.g. In Progress / Completed Month Year)',
  },
  {
    id: 'szu',
    institution: 'Shaikh Zayed University',
    degree: 'B.S. in Computer Science',
    status: 'REPLACE_ME (e.g. Completed Month Year)',
  },
]

export interface CertificationEntry {
  id: string
  name: string
  issuer: string
  date: string
}

/**
 * Only verified certifications should appear here (per acceptance
 * criteria US-029). Empty until Abdullah provides verified details.
 */
export const certifications: CertificationEntry[] = []
