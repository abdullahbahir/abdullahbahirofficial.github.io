import { GraduationCap, Award } from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { education, certifications } from '../data/education'

export function Education() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <SEO title="Education" description="Abdullah Bahir's academic background and certifications." />
      <SectionHeading eyebrow="Academic Background" title="Education & Certifications" />

      <div className="mb-10 space-y-4">
        {education.map((entry) => (
          <div
            key={entry.id}
            className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <GraduationCap size={20} />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{entry.degree}</h3>
              <p className="text-slate-600 dark:text-slate-300">{entry.institution}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{entry.status}</p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="mb-4 text-xl font-semibold text-slate-900 dark:text-white">Certifications</h3>
      {certifications.length === 0 ? (
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
          <Award size={20} />
          <p>No verified certifications to display yet. Check back soon.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <h4 className="font-semibold text-slate-900 dark:text-white">{cert.name}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {cert.issuer} &middot; {cert.date}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
