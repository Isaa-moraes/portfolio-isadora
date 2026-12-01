import { SKILL_CATEGORIES } from '../data/portfolio'
import { CategoryIcon, TechIcon } from './Icons'

export function Skills() {
  return (
    <section
      id="tecnologias"
      aria-labelledby="tecnologias-titulo"
      className="border-t border-border py-20 sm:py-28"
    >
      <div className="mb-12 sm:mb-14">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
          Ferramentas e tecnologias
        </p>
        <h2
          id="tecnologias-titulo"
          className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
        >
          O que eu sei usar
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="rounded-2xl border border-border bg-bg p-6 transition-colors hover:border-accent/60 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-accent">
                <CategoryIcon name={category.icon} className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                {category.title}
              </h3>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2.5">
              {category.items.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <TechIcon name={item} className="h-4 w-4 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
