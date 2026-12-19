import { Download, Mail, Share2 } from 'lucide-react'
import { useState } from 'react'
import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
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

  const contactItems = [
    { href: `mailto:${site.email}`, icon: Mail, label: 'Email', value: site.email, external: false },
    { href: site.linkedinUrl, icon: LinkedinIcon, label: 'LinkedIn', value: 'View profile', external: true },
    { href: site.githubUrl, icon: GithubIcon, label: 'GitHub', value: 'View profile', external: true },
    { href: site.resumePath, icon: Download, label: 'Resume', value: 'Download PDF', external: false, download: true },
  ]

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SEO title="Contact" description="Get in touch with Abdullah Bahir." />
      <Reveal>
        <SectionHeading eyebrow="Let's connect" title="Resume & Contact" />
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2">
        {contactItems.map((item, i) => (
          <Reveal key={item.label} delay={i * 60}>
            <a
              href={item.href}
              {...(item.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              {...(item.download ? { download: true } : {})}
              className="block"
            >
              <Card className="flex h-full items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                  <item.icon size={20} />
                </span>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{item.label}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{item.value}</p>
                </div>
              </Card>
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mt-8">
        <Button variant="secondary" onClick={handleShare}>
          <Share2 size={16} /> {copied ? 'Link copied!' : 'Share this website'}
        </Button>
      </div>
    </div>
  )
}
