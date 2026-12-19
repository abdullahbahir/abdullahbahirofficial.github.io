import { Briefcase } from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Tag } from '../components/ui/Tag'
import { Reveal } from '../components/ui/Reveal'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <SEO title="Experience" description="Abdullah Bahir's professional software engineering experience." />
      <Reveal>
        <SectionHeading eyebrow="Career History" title="Professional Experience" />
      </Reveal>

      <div className="relative space-y-8 border-l-2 border-dashed border-indigo-200 pl-8 dark:border-indigo-500/20">
        {experience.map((job, i) => (
          <Reveal key={job.id} delay={i * 100}>
            <article className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/30">
              <span className="bg-gradient-brand absolute -left-[41px] top-7 h-4 w-4 rounded-full ring-4 ring-white dark:ring-slate-950" />
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Briefcase size={20} />
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{job.position}</h3>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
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
          </Reveal>
        ))}
      </div>
    </div>
  )
}
