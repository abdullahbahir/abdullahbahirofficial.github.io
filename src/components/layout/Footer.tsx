import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { site } from '../../config/site'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:justify-between sm:px-6 dark:text-slate-400">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            <GithubIcon size={20} />
          </a>
          <a
            href={site.linkedinUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn profile"
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            <LinkedinIcon size={20} />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Send email"
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}
