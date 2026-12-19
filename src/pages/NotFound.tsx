import { Link } from 'react-router-dom'
import { SEO } from '../components/ui/SEO'

export function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <SEO title="Page Not Found" description="This page could not be found." />
      <h1 className="text-5xl font-bold text-slate-900 dark:text-white">404</h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
        Sorry, the page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Back to Home
      </Link>
    </div>
  )
}
