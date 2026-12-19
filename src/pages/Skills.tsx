import {
  Code2,
  Database,
  FlaskConical,
  Layers,
  LayoutDashboard,
  Rocket,
  Sparkles,
  TestTube2,
  Wrench,
} from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Tag } from '../components/ui/Tag'
import { skillCategories } from '../data/skills'

const icons: Record<string, React.ComponentType<{ size?: number }>> = {
  languages: Code2,
  frontend: LayoutDashboard,
  backend: Layers,
  testing: TestTube2,
  'api-tools': FlaskConical,
  devops: Rocket,
  databases: Database,
  tools: Wrench,
  'ai-assisted': Sparkles,
}

export function Skills() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SEO title="Skills" description="Abdullah Bahir's technical skills across languages, frameworks, and tools." />
      <SectionHeading eyebrow="Capabilities" title="Technical Skills" />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => {
          const Icon = icons[category.id] ?? Code2
          return (
            <div
              key={category.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Icon size={20} />
                </span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
