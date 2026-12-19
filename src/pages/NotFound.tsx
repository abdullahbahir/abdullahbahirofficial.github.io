import { Link } from 'react-router-dom'
import { SEO } from '../components/ui/SEO'
import { buttonClasses } from '../components/ui/Button'

export function NotFound() {
  return (
    <div className="bg-mesh flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <SEO title="Page Not Found" description="This page could not be found." />
      <p className="text-gradient-brand text-7xl font-extrabold">404</p>
      <p className="mx-auto mt-4 max-w-md text-lg text-slate-600 dark:text-slate-300">
        Sorry, the page you're looking for doesn't exist.
      </p>
      <Link to="/" className={`mt-8 ${buttonClasses('primary')}`}>
        Back to Home
      </Link>
    </div>
  )
}
