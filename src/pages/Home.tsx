import { Link } from 'react-router-dom'
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ProjectCard } from '../components/projects/ProjectCard'
import { Tag } from '../components/ui/Tag'
import { Button, buttonClasses } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons'
import { site } from '../config/site'
import { projects } from '../data/projects'
import { skillCategories } from '../data/skills'
import { experience } from '../data/experience'

function yearsOfExperience(): number {
  const earliestStart = experience
    .map((job) => new Date(`${job.startDate} 1`))
    .sort((a, b) => a.getTime() - b.getTime())[0]
  if (!earliestStart || Number.isNaN(earliestStart.getTime())) return 0
  const diffMs = Date.now() - earliestStart.getTime()
  return Math.max(1, Math.floor(diffMs / (1000 * 60 * 60 * 24 * 365.25)))
}

export function Home() {
  const featuredProjects = projects.filter((project) => project.featured)
  const totalSkills = skillCategories.flatMap((category) => category.skills).length
  const years = yearsOfExperience()

  const stats = [
    { label: 'Years of Experience', value: `${years}+` },
    { label: 'Technologies', value: `${totalSkills}+` },
    { label: 'Skill Areas', value: `${skillCategories.length}` },
  ]

  return (
    <>
      <SEO title="Home" description={site.tagline} />

      <section className="bg-mesh relative overflow-hidden">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 text-slate-400/40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)] dark:text-slate-600/20" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="flex flex-col items-center gap-12 text-center lg:flex-row lg:items-center lg:gap-16 lg:text-left">
            <div className="flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
                <Sparkles size={13} /> {site.title}
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
                Hi, I'm <span className="text-gradient-brand">{site.name}</span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-xl font-medium text-slate-700 lg:mx-0 dark:text-slate-200">
                {site.tagline}
              </p>
              <p className="mx-auto mt-4 max-w-xl text-slate-600 lg:mx-0 dark:text-slate-400">
                {site.shortIntro}
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Link to="/projects" className={buttonClasses('primary')}>
                  Explore My Projects <ArrowRight size={16} />
                </Link>
                <Button variant="secondary" href={site.resumePath} download>
                  Download Resume <Download size={16} />
                </Button>
              </div>

              <div className="mt-8 flex justify-center gap-5 lg:justify-start">
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                  className="text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  <GithubIcon size={22} />
                </a>
                <a
                  href={site.linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  className="text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  <LinkedinIcon size={22} />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  aria-label="Send email"
                  className="text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  <Mail size={22} />
                </a>
              </div>

              <dl className="mx-auto mt-12 grid max-w-md grid-cols-3 gap-4 lg:mx-0">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="text-gradient-brand text-3xl font-extrabold">{stat.value}</dd>
                    <dd className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative shrink-0">
              <div className="bg-gradient-brand absolute -inset-3 rounded-full opacity-30 blur-2xl" aria-hidden="true" />
              <img
                src={site.profilePhoto}
                alt={`Portrait of ${site.name}`}
                className="relative h-56 w-56 rounded-full object-cover ring-4 ring-white sm:h-64 sm:w-64 dark:ring-slate-900"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading eyebrow="Featured Work" title="Selected Projects" />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.id} delay={i * 80}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              View all projects <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading eyebrow="Capabilities" title="Technical Skills" />
            <div className="flex flex-wrap gap-2">
              {skillCategories.flatMap((category) => category.skills).map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
            <div className="mt-6">
              <Link
                to="/skills"
                className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                See full skill breakdown <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
