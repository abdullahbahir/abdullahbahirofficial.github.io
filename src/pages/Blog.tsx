import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { SEO } from '../components/ui/SEO'
import { SectionHeading } from '../components/ui/SectionHeading'
import { BlogCard } from '../components/blog/BlogCard'
import { Reveal } from '../components/ui/Reveal'
import { getAllPosts, getAllCategories } from '../lib/markdown'

export function Blog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const posts = getAllPosts()
  const categories = getAllCategories()

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return posts.filter((post) => {
      const matchesCategory = category === 'All' || post.category === category
      const matchesQuery =
        normalizedQuery.length === 0 ||
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [posts, query, category])

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <SEO title="Blog" description="Technical articles by Abdullah Bahir on software engineering and testing." />
      <Reveal>
        <SectionHeading eyebrow="Writing" title="Technical Blog" />

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles by title or keyword..."
              aria-label="Search articles"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            <option value="All">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </Reveal>

      {filteredPosts.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">No articles match your search.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {filteredPosts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 4) * 70}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  )
}
