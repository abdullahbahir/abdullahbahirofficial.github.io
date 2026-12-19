import { Download, Mail, Share2 } from 'lucide-react'
import { useState } from 'react'
import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Card } from '../components/ui/Card'
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons'
import { site } from '../config/site'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const shareData = { title: `${site.name} | ${site.title}`, url: site.siteUrl }
    if (navigator.share) {
      try {
        await navigator.share(shareData)
        return
      } catch {
        // user cancelled or share failed; fall back to clipboard copy below
      }
    }
    await navigator.clipboard.writeText(site.siteUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SEO title="Contact" description="Get in touch with Abdullah Bahir." />
      <SectionHeading eyebrow="Let's connect" title="Resume & Contact" />

      <div className="grid gap-4 sm:grid-cols-2">
        <a href={`mailto:${site.email}`} className="block">
          <Card className="flex h-full items-center gap-4">
            <Mail size={22} className="text-blue-600 dark:text-blue-400" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Email</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{site.email}</p>
            </div>
          </Card>
        </a>

        <a href={site.linkedinUrl} target="_blank" rel="noreferrer noopener" className="block">
          <Card className="flex h-full items-center gap-4">
            <LinkedinIcon size={22} className="text-blue-600 dark:text-blue-400" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">LinkedIn</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">View profile</p>
            </div>
          </Card>
        </a>

        <a href={site.githubUrl} target="_blank" rel="noreferrer noopener" className="block">
          <Card className="flex h-full items-center gap-4">
            <GithubIcon size={22} className="text-blue-600 dark:text-blue-400" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">GitHub</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">View profile</p>
            </div>
          </Card>
        </a>

        <a href={site.resumePath} download className="block">
          <Card className="flex h-full items-center gap-4">
            <Download size={22} className="text-blue-600 dark:text-blue-400" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Resume</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Download PDF</p>
            </div>
          </Card>
        </a>
      </div>

      <button
        type="button"
        onClick={handleShare}
        className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
      >
        <Share2 size={16} /> {copied ? 'Link copied!' : 'Share this website'}
      </button>
    </div>
  )
}
