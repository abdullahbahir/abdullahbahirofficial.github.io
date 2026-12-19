import { publicPath } from '../lib/paths'

/**
 * Single source of truth for personal/contact details and asset paths.
 * Replace every REPLACE_ME placeholder with real information, then the
 * rest of the site (meta tags, buttons, links) updates automatically.
 */
export const site = {
  name: 'Abdullah Bahir',
  title: 'Software Engineer',
  tagline: 'Building Modern Software Solutions Through Technology and Innovation.',
  location: 'REPLACE_ME (e.g. Dallas, TX)',

  email: 'REPLACE_ME@example.com',
  linkedinUrl: 'https://www.linkedin.com/in/REPLACE_ME',
  githubUrl: 'https://github.com/REPLACE_ME',
  githubUsername: 'abdullahbahir',
  siteUrl: 'https://abdullahbahir.github.io/abdullahbahirofficial.github.io',

  resumePath: publicPath('/resume-placeholder.pdf'),
  profilePhoto: publicPath('/profile-placeholder.png'),

  shortIntro:
    'Software Engineer with experience building reliable applications and automation frameworks across the financial services industry. Focused on writing maintainable Java and TypeScript, designing resilient test automation, and shipping software through modern CI/CD pipelines.',
} as const
