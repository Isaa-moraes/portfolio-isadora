import { PROJECTS } from '../data/portfolio'
import { ArrowUpRightIcon, GithubIcon } from './Icons'
import { ProjectMockup } from './ProjectMockup'

export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="border-t border-border py-20 sm:py-28"
    >
      <div className="mb-12 sm:mb-16">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
          Portfólio selecionado
        </p>
        <h2
          id="projetos-titulo"
          className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
        >
          Projetos
        </h2>
      </div>

      <div className="divide-y divide-border">
        {PROJECTS.map((project, index) => (
          <article
            key={project.id}
            className={
              index === 0
                ? 'pb-14 sm:pb-20'
                : index === PROJECTS.length - 1
                  ? 'pt-14 sm:pt-20'
                  : 'py-14 sm:py-20'
            }
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="flex flex-col gap-6 lg:col-span-6">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm font-semibold tracking-[0.12em] text-accent">
                      0{index + 1}
                    </span>
                    <span
                      className="h-px w-8 bg-accent/60"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {project.title}
                  </h3>
                </div>

                <div className="space-y-4 text-sm leading-relaxed text-ink/90 sm:text-base sm:leading-relaxed">
                  {project.details.map((detail) => (
                    <p key={detail.label}>
                      <strong className="font-semibold text-ink">
                        {detail.label}:
                      </strong>{' '}
                      {detail.text}
                    </p>
                  ))}
                </div>

                <ul
                  className="flex flex-wrap gap-2"
                  aria-label={`Tecnologias utilizadas em ${project.title}`}
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visitar projeto ${project.title} (abre em nova aba)`}
                      className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent-hover"
                    >
                      <span>Visitar projeto</span>
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  )}

                  {project.codeUrl && (
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver código no GitHub de ${project.title} (abre em nova aba)`}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span>Ver código</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <ProjectMockup projectId={project.id} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
