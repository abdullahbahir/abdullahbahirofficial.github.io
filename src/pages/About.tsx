import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Card } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { site } from '../config/site'

export function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <SEO title="About" description="Learn about Abdullah Bahir's background, education, and goals as a Software Engineer." />
      <Reveal>
        <SectionHeading eyebrow="Get to know me" title="About Me" />
      </Reveal>

      <Reveal>
        <Card className="mb-10">
          <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">Background</h3>
          <p className="text-slate-600 dark:text-slate-300">{site.shortIntro}</p>
        </Card>
      </Reveal>

      <div className="relative space-y-8 border-l-2 border-dashed border-indigo-200 pl-8 dark:border-indigo-500/20">
        <Reveal delay={80}>
          <div className="relative">
            <span className="bg-gradient-brand absolute -left-[41px] top-1 h-4 w-4 rounded-full ring-4 ring-white dark:ring-slate-950" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Education</h3>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              M.S. in Software Engineering, Regis University; B.S. in Computer Science, Shaikh Zayed
              University. See the{' '}
              <a href="/education" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
                Education page
              </a>{' '}
              for details.
            </p>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="relative">
            <span className="bg-gradient-brand absolute -left-[41px] top-1 h-4 w-4 rounded-full ring-4 ring-white dark:ring-slate-950" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Career</h3>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              Currently an Associate Software Engineer, previously a Test Automation Engineer. Full
              history on the{' '}
              <a href="/experience" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
                Experience page
              </a>
              .
            </p>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="relative">
            <span className="bg-gradient-brand absolute -left-[41px] top-1 h-4 w-4 rounded-full ring-4 ring-white dark:ring-slate-950" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Interests &amp; Goals</h3>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              Interested in backend development, software architecture, system design, and AI-assisted
              engineering. Focused on growing into roles with greater technical ownership while
              continuing to build reliable, well-tested software.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
