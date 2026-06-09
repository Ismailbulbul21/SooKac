import { Link } from 'react-router-dom'

interface NavCardProps {
  title: string
  description: string
  to: string
}

export default function NavCard({ title, description, to }: NavCardProps) {
  return (
    <Link
      to={to}
      className="group block rounded-xl border border-gray-200 bg-surface p-6 shadow-sm transition-colors hover:border-brand hover:bg-surface-muted focus-visible:border-brand"
    >
      <h3 className="mb-2 text-lg font-semibold text-text group-hover:text-brand">{title}</h3>
      <p className="text-sm leading-relaxed text-text-muted">{description}</p>
    </Link>
  )
}
