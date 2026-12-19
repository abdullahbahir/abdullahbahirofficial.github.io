import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { Tag } from '../components/ui/Tag'
import { GithubIcon } from '../components/ui/BrandIcons'
import { projects } from '../data/projects'

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <SEO title={project.title} description={project.description} />

      <Link
        to="/projects"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
      >
        <ArrowLeft size={16} /> Back to Projects
      </Link>

      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        className="mb-6 h-64 w-full rounded-xl object-cover sm:h-80"
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{project.title}</h1>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
          {project.category}
        </span>
      </div>

      <p className="mt-4 text-slate-600 dark:text-slate-300">{project.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <GithubIcon size={16} /> View Source on GitHub
        </a>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <ExternalLink size={16} /> Live Demo
          </a>
        )}
      </div>
    </div>
  )
}
