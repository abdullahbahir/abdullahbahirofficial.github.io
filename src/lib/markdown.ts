export interface BlogPost {
  slug: string
  title: string
  date: string
  category: string
  excerpt: string
  content: string
  readingTimeMinutes: number
}

const rawModules = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) {
    return { data: {}, content: raw }
  }
  const [, frontmatter, content] = match
  const data: Record<string, string> = {}
  for (const line of frontmatter.split(/\r?\n/)) {
    const lineMatch = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/)
    if (!lineMatch) continue
    const [, key, rawValue] = lineMatch
    data[key] = rawValue.trim().replace(/^"(.*)"$/, '$1')
  }
  return { data, content: content.trim() }
}

function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

function slugFromPath(path: string): string {
  const parts = path.split('/')
  return parts[parts.length - 1].replace(/\.md$/, '')
}

const posts: BlogPost[] = Object.entries(rawModules).map(([path, raw]) => {
  const { data, content } = parseFrontmatter(raw)
  return {
    slug: slugFromPath(path),
    title: data.title ?? slugFromPath(path),
    date: data.date ?? '',
    category: data.category ?? 'General',
    excerpt: data.excerpt ?? '',
    content,
    readingTimeMinutes: estimateReadingTime(content),
  }
})

posts.sort((a, b) => (a.date < b.date ? 1 : -1))

export function getAllPosts(): BlogPost[] {
  return posts
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug)
}

export function getAllCategories(): string[] {
  return Array.from(new Set(posts.map((post) => post.category))).sort()
}

export function getRelatedPosts(slug: string, limit = 2): BlogPost[] {
  const current = getPostBySlug(slug)
  if (!current) return []
  return posts
    .filter((post) => post.slug !== slug && post.category === current.category)
    .slice(0, limit)
}
