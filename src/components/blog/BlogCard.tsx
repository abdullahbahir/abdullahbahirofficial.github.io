import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import type { BlogPost } from '../../lib/markdown'
import { Tag } from '../ui/Tag'

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
        <Tag>{post.category}</Tag>
        {post.date && <span>{post.date}</span>}
        <span className="inline-flex items-center gap-1">
          <Clock size={14} /> {post.readingTimeMinutes} min read
        </span>
      </div>
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
        <Link to={`/blog/${post.slug}`} className="hover:text-blue-600 dark:hover:text-blue-400">
          {post.title}
        </Link>
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-300">{post.excerpt}</p>
      <Link
        to={`/blog/${post.slug}`}
        className="mt-auto text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
      >
        Read article →
      </Link>
    </article>
  )
}
