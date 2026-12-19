import { Briefcase } from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Tag } from '../components/ui/Tag'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <SEO title="Experience" description="Abdullah Bahir's professional software engineering experience." />
      <SectionHeading eyebrow="Career History" title="Professional Experience" />

      <div className="space-y-8">
        {experience.map((job) => (
          <article
            key={job.id}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Briefcase size={20} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{job.position}</h3>
                  <p className="text-slate-600 dark:text-slate-300">{job.company}</p>
                </div>
              </div>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {job.startDate} – {job.endDate}
              </span>
            </div>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              {job.technologies.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
