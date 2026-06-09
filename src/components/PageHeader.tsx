interface PageHeaderProps {
  title: string
  intro?: string
  subtitle?: string
}

export default function PageHeader({ title, intro, subtitle }: PageHeaderProps) {
  return (
    <header className="mb-10">
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-text sm:text-4xl">{title}</h1>
      {subtitle && <p className="mb-3 text-lg text-text-muted">{subtitle}</p>}
      {intro && <p className="text-lg leading-relaxed text-text/90">{intro}</p>}
    </header>
  )
}
