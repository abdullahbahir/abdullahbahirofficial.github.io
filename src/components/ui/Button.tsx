import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'

export const buttonVariants = {
  primary:
    'bg-gradient-brand text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'border border-slate-300 text-slate-800 bg-white hover:bg-slate-50 hover:-translate-y-0.5 active:translate-y-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800',
  ghost: 'text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400',
}

/** Compose button-style classes for use on any element, e.g. react-router's <Link>. */
export function buttonClasses(variant: keyof typeof buttonVariants = 'primary', className = ''): string {
  return `${base} ${buttonVariants[variant]} ${className}`
}

interface CommonProps {
  variant?: keyof typeof buttonVariants
  children: ReactNode
  className?: string
}

type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type ButtonAsAnchor = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

/** Plain <button> or <a> styled as a button. For react-router <Link>, use buttonClasses() instead. */
export function Button(props: ButtonAsButton | ButtonAsAnchor) {
  const { variant = 'primary', children, className = '', ...rest } = props
  const classes = buttonClasses(variant, className)

  if ('href' in rest && rest.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    )
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
