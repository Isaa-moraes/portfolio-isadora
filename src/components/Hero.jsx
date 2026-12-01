import { CONTACT, HERO_HIGHLIGHTS, PROFILE } from '../data/portfolio'
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons'

export function Hero() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Sobre mim
          </p>

          <h1
            id="sobre-titulo"
            className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.1]"
          >
            {PROFILE.name}
          </h1>

          <p className="mt-3 text-base font-medium text-ink-muted sm:text-lg">
            {PROFILE.role} · {PROFILE.location}
          </p>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink/90 sm:text-lg sm:leading-[1.75]">
            {PROFILE.about}
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3"
            aria-label="Links diretos de contato"
          >
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-accent underline decoration-border underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent"
            >
              <MailIcon className="h-4 w-4" />
              <span>E-mail</span>
            </a>

            <a
              href={CONTACT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline decoration-border underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>

            <a
              href={CONTACT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline decoration-border underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
        </div>

        <aside
          aria-label="Resumo rápido"
          className="rounded-2xl border border-border bg-surface p-6 sm:p-7 lg:col-span-5 lg:mt-6"
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Resumo rápido
            </span>
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
          </div>

          <dl className="mt-5 divide-y divide-border">
            {HERO_HIGHLIGHTS.map((item, index) => (
              <div
                key={item.label}
                className={
                  index === 0
                    ? 'pb-4'
                    : index === HERO_HIGHLIGHTS.length - 1
                      ? 'pt-4'
                      : 'py-4'
                }
              >
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                  {item.label}
                </dt>
                <dd
                  className={`mt-1.5 text-sm font-medium leading-snug sm:text-base ${
                    item.accent ? 'text-accent' : 'text-ink'
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}
