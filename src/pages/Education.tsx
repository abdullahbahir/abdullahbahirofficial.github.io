import { GraduationCap, Award } from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Card } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { education, certifications } from '../data/education'

export function Education() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <SEO title="Education" description="Abdullah Bahir's academic background and certifications." />
      <Reveal>
        <SectionHeading eyebrow="Academic Background" title="Education & Certifications" />
      </Reveal>

      <div className="mb-12 space-y-4">
        {education.map((entry, i) => (
          <Reveal key={entry.id} delay={i * 100}>
            <Card className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                <GraduationCap size={20} />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{entry.degree}</h3>
                <p className="text-slate-600 dark:text-slate-300">{entry.institution}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{entry.status}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Certifications</h3>
        {certifications.length === 0 ? (
          <div className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
            <Award size={20} />
            <p>No verified certifications to display yet. Check back soon.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {certifications.map((cert) => (
              <Card key={cert.id}>
                <h4 className="font-semibold text-slate-900 dark:text-white">{cert.name}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {cert.issuer} &middot; {cert.date}
                </p>
              </Card>
            ))}
          </div>
        )}
      </Reveal>
    </div>
  )
}
