import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Lock } from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { Tag } from '../components/ui/Tag'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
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
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
      >
        <ArrowLeft size={16} /> Back to Projects
      </Link>

      <Reveal>
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="mb-6 h-64 w-full rounded-2xl object-cover shadow-lg sm:h-80"
        />

        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{project.title}</h1>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
            {project.category}
          </span>
        </div>

        <p className="mt-4 text-slate-600 dark:text-slate-300">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {project.githubUrl ? (
            <Button variant="secondary" href={project.githubUrl} target="_blank" rel="noreferrer noopener">
              <GithubIcon size={16} /> View Source on GitHub
            </Button>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
              <Lock size={16} /> Private repository
            </span>
          )}
          {project.liveUrl && (
            <Button variant="primary" href={project.liveUrl} target="_blank" rel="noreferrer noopener">
              <ExternalLink size={16} /> Live Demo
            </Button>
          )}
        </div>
      </Reveal>
    </div>
  )
}
