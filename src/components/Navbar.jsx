import { CONTACT, NAV_LINKS, PROFILE } from '../data/portfolio'

export function Navbar() {
  return (
    <header className="border-b border-border bg-bg">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6">
        <div className="flex flex-col">
          <a
            href="#topo"
            className="font-display text-base font-semibold tracking-tight text-ink transition-colors hover:text-accent"
          >
            {PROFILE.name}
          </a>
          <p className="text-sm text-ink-muted">{PROFILE.role}</p>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-accent">
            {PROFILE.location}
          </p>
          <nav aria-label="Navegação principal">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-ink-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="font-medium text-accent underline-offset-4 transition-colors hover:text-accent-hover hover:underline"
                >
                  E-mail
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}
