import { Link, Outlet } from 'react-router-dom'
import { NAV_LINKS } from '../constants/config'

function Logo() {
  return (
    <Link to="/" className="inline-flex items-center gap-2 rounded-lg focus-visible:outline-offset-4">
      <img src="/sookac-logo.svg" alt="SooKac" className="h-9 w-auto" />
    </Link>
  )
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-gray-200 bg-surface">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Logo />
          <nav aria-label="Main navigation">
            <ul className="flex flex-wrap gap-x-1 gap-y-2 text-sm text-text-muted">
              {NAV_LINKS.map((link, index) => (
                <li key={link.path} className="flex items-center">
                  {index > 0 && <span className="mx-2 text-gray-300" aria-hidden="true">·</span>}
                  <Link
                    to={link.path}
                    className="transition-colors hover:text-brand focus-visible:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
          <Outlet />
        </div>
      </main>

      <footer className="border-t border-gray-200 bg-surface-muted">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <p className="mb-4 text-sm text-text-muted">
            © 2026 SooKac. All rights reserved.
          </p>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-text-muted transition-colors hover:text-brand focus-visible:text-brand"
                  >
                    {link.label === 'Privacy' ? 'Privacy Policy' : link.label === 'Terms' ? 'Terms of Service' : link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  )
}
