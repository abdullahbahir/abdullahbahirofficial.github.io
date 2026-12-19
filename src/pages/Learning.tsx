import { CheckCircle2, CircleDashed, Loader2 } from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Card } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { learningRoadmap, type LearningStatus } from '../data/learning'

const statusConfig: Record<
  LearningStatus,
  { label: string; icon: React.ComponentType<{ size?: number; className?: string }>; className: string }
> = {
  completed: {
    label: 'Completed',
    icon: CheckCircle2,
    className: 'text-green-600 dark:text-green-400',
  },
  ongoing: {
    label: 'Ongoing',
    icon: Loader2,
    className: 'text-indigo-600 dark:text-indigo-400',
  },
  planned: {
    label: 'Planned',
    icon: CircleDashed,
    className: 'text-slate-500 dark:text-slate-400',
  },
}

export function Learning() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <SEO title="Learning" description="Abdullah Bahir's ongoing learning roadmap and professional development." />
      <Reveal>
        <SectionHeading
          eyebrow="Growth"
          title="Learning & Professional Development"
          description="Continuous learning is part of how I approach software engineering. Here's what I'm currently focused on."
        />
      </Reveal>

      <div className="space-y-4">
        {learningRoadmap.map((item, i) => {
          const config = statusConfig[item.status]
          const Icon = config.icon
          return (
            <Reveal key={item.id} delay={i * 60}>
              <Card className="flex items-start gap-4">
                <Icon size={20} className={`mt-0.5 shrink-0 ${config.className}`} />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                    <span className={`text-xs font-semibold uppercase tracking-wide ${config.className}`}>
                      {config.label}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
                </div>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}
