import { Link } from 'react-router-dom'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ProjectCard } from '../components/projects/ProjectCard'
import { Tag } from '../components/ui/Tag'
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons'
import { site } from '../config/site'
import { projects } from '../data/projects'
import { skillCategories } from '../data/skills'

export function Home() {
  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <>
      <SEO title="Home" description={site.tagline} />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col items-center gap-10 text-center lg:flex-row lg:items-center lg:gap-16 lg:text-left">
          <div className="flex-1">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {site.title}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {site.name}
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600 lg:mx-0 dark:text-slate-300">
              {site.tagline}
            </p>
            <p className="mx-auto mt-4 max-w-xl text-slate-600 lg:mx-0 dark:text-slate-300">
              {site.shortIntro}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Explore My Projects <ArrowRight size={16} />
              </Link>
              <a
                href={site.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Download Resume <Download size={16} />
              </a>
            </div>

            <div className="mt-8 flex justify-center gap-5 lg:justify-start">
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
              >
                <GithubIcon size={24} />
              </a>
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
                className="text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
              >
                <LinkedinIcon size={24} />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Send email"
                className="text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="shrink-0">
            <img
              src={site.profilePhoto}
              alt={`Portrait of ${site.name}`}
              className="h-56 w-56 rounded-full object-cover ring-4 ring-blue-100 sm:h-64 sm:w-64 dark:ring-blue-500/20"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Featured Work" title="Selected Projects" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="mt-8">
            <Link to="/projects" className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400">
              View all projects →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Capabilities" title="Technical Skills" />
          <div className="flex flex-wrap gap-2">
            {skillCategories.flatMap((category) => category.skills).map((skill) => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </div>
          <div className="mt-6">
            <Link to="/skills" className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400">
              See full skill breakdown →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
