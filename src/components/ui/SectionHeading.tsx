interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  centered?: boolean
}

export function SectionHeading({ eyebrow, title, description, centered = false }: SectionHeadingProps) {
  return (
    <div className={`mb-10 max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <div className={`mb-3 flex items-center gap-2 ${centered ? 'justify-center' : ''}`}>
          <span className="bg-gradient-brand h-1.5 w-6 rounded-full" />
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {eyebrow}
          </p>
        </div>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">{description}</p>
      )}
    </div>
  )
}
