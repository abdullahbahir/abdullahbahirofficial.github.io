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
import { Card } from '../components/ui/Card'
import { Tag } from '../components/ui/Tag'
import { Reveal } from '../components/ui/Reveal'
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
      <Reveal>
        <SectionHeading eyebrow="Capabilities" title="Technical Skills" />
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, i) => {
          const Icon = icons[category.id] ?? Code2
          return (
            <Reveal key={category.id} delay={i * 60}>
              <Card>
                <div className="mb-4 flex items-center gap-3">
                  <span className="bg-gradient-brand flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm">
                    <Icon size={20} />
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Tag key={skill}>{skill}</Tag>
                  ))}
                </div>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}
