/**
 * Resolves a path to a file in the `public/` directory against Vite's
 * configured base path, so links/images keep working whether the site is
 * deployed at a domain root or under a GitHub Pages project subpath.
 */
export function publicPath(path: string): string {
  const base = import.meta.env.BASE_URL
  return base.replace(/\/$/, '') + '/' + path.replace(/^\//, '')
}
