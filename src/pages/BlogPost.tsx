import { useParams, Link, Navigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, Clock } from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { Tag } from '../components/ui/Tag'
import { Reveal } from '../components/ui/Reveal'
import { LinkedinIcon, XIcon } from '../components/ui/BrandIcons'
import { getPostBySlug, getRelatedPosts } from '../lib/markdown'
import { site } from '../config/site'

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPostBySlug(slug) : undefined

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  const related = getRelatedPosts(post.slug)
  const postUrl = `${site.siteUrl}/blog/${post.slug}`

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SEO title={post.title} description={post.excerpt} />

      <Link
        to="/blog"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
      >
        <ArrowLeft size={16} /> Back to Blog
      </Link>

      <div className="mb-4 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
        <Tag>{post.category}</Tag>
        {post.date && <span>{post.date}</span>}
        <span className="inline-flex items-center gap-1">
          <Clock size={14} /> {post.readingTimeMinutes} min read
        </span>
      </div>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {post.title}
      </h1>

      <Reveal>
        <div className="prose prose-slate mt-8 max-w-none dark:prose-invert prose-a:text-indigo-600 dark:prose-a:text-indigo-400">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>
      </Reveal>

      <div className="mt-10 flex items-center gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Share:</span>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Share on LinkedIn"
          className="text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <LinkedinIcon size={20} />
        </a>
        <a
          href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(postUrl)}&text=${encodeURIComponent(post.title)}`}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Share on Twitter/X"
          className="text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <XIcon size={20} />
        </a>
      </div>

      {related.length > 0 && (
        <div className="mt-10 border-t border-slate-200 pt-8 dark:border-slate-800">
          <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Related Articles</h2>
          <ul className="space-y-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/blog/${item.slug}`}
                  className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  )
}
