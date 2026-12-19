import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Card } from '../components/ui/Card'
import { site } from '../config/site'

export function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <SEO title="About" description="Learn about Abdullah Bahir's background, education, and goals as a Software Engineer." />
      <SectionHeading eyebrow="Get to know me" title="About Me" />

      <Card className="mb-8">
        <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">Background</h3>
        <p className="text-slate-600 dark:text-slate-300">{site.shortIntro}</p>
      </Card>

      <div className="relative border-l border-slate-200 pl-6 dark:border-slate-800">
        <div className="mb-8">
          <div className="absolute -ml-[29px] mt-1 h-3 w-3 rounded-full bg-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Education</h3>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            M.S. in Software Engineering, Regis University; B.S. in Computer Science, Shaikh Zayed
            University. See the <a href="/education" className="text-blue-600 hover:underline dark:text-blue-400">Education page</a> for details.
          </p>
        </div>

        <div className="mb-8">
          <div className="absolute -ml-[29px] mt-1 h-3 w-3 rounded-full bg-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Career</h3>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            Currently an Associate Software Engineer at JPMorgan Chase &amp; Co., previously a Test
            Automation Engineer at Comerica Bank. Full history on the{' '}
            <a href="/experience" className="text-blue-600 hover:underline dark:text-blue-400">Experience page</a>.
          </p>
        </div>

        <div>
          <div className="absolute -ml-[29px] mt-1 h-3 w-3 rounded-full bg-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Interests &amp; Goals</h3>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            Interested in backend development, software architecture, system design, and AI-assisted
            engineering. Focused on growing into roles with greater technical ownership while
            continuing to build reliable, well-tested software.
          </p>
        </div>
      </div>
    </div>
  )
}
