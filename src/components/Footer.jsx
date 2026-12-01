import { useEffect, useState } from 'react'
import { CONTACT, PROFILE } from '../data/portfolio'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from './Icons'

export function Footer() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = setTimeout(() => setCopied(false), 2500)
    return () => clearTimeout(timer)
  }, [copied])

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setCopied(true)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = CONTACT.email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'absolute'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
    }
  }

  return (
    <footer
      id="contato"
      aria-labelledby="contato-titulo"
      className="mx-auto max-w-5xl px-5 sm:px-8"
    >
      <div className="flex flex-col gap-12 border-t border-border pt-20 pb-14 sm:pt-28 sm:pb-16">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Contato
          </p>
          <h2
            id="contato-titulo"
            className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            Vamos conversar
          </h2>
          <p className="mt-3 text-sm text-ink-muted sm:text-base">
            {CONTACT.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent-hover"
          >
            {copied ? (
              <>
                <CheckIcon className="h-4 w-4" />
                <span>E-mail copiado</span>
              </>
            ) : (
              <>
                <CopyIcon className="h-4 w-4" />
                <span>Copiar e-mail</span>
              </>
            )}
          </button>

          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <MailIcon className="h-4 w-4" />
            <span>Enviar e-mail</span>
          </a>

          <a
            href={CONTACT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Isadora Aquino Moraes (abre em nova aba)"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon className="h-4 w-4" />
            <span>{CONTACT.githubLabel}</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>

          <a
            href={CONTACT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Isadora Aquino Moraes (abre em nova aba)"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span>{CONTACT.linkedinLabel}</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        <p className="sr-only" aria-live="polite">
          {copied ? 'E-mail copiado para a área de transferência.' : ''}
        </p>

        <blockquote className="border-t border-border pt-14 pb-4">
          <div className="border-l-2 border-accent pl-5 sm:pl-8">
            <p className="font-display text-2xl italic leading-snug tracking-tight text-ink sm:text-3xl lg:text-[2.25rem]">
              “{PROFILE.quote}”
            </p>
          </div>
        </blockquote>

        <div className="flex flex-col gap-1 border-t border-border pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{PROFILE.name}</p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  )
}
