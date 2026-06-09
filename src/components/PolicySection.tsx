import type { ReactNode } from 'react'

interface PolicySectionProps {
  title: string
  children: ReactNode
}

export default function PolicySection({ title, children }: PolicySectionProps) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-xl font-semibold text-text">{title}</h2>
      <div className="space-y-3 text-base leading-relaxed text-text/90">{children}</div>
    </section>
  )
}
