import { useState } from 'react'

function BrowserMockup() {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-border bg-bg"
      role="img"
      aria-label="Mockup de janela de navegador da landing page Corrida Noturna OC com notas 100 em Performance e 96 em Acessibilidade no Lighthouse"
    >
      {/* Barra do navegador */}
      <div className="flex items-center gap-3 border-b border-border bg-surface px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
        </div>
        <div className="flex-1 rounded-md border border-border bg-bg px-3 py-1 text-[11px] font-medium text-ink-muted">
          lp-evento-isadora.vercel.app
        </div>
        <span className="rounded border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
          PWA
        </span>
      </div>

      {/* Prévia da página */}
      <div className="space-y-5 p-5 sm:p-6">
        <div className="rounded-xl border border-border bg-surface/60 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              Evento · Osvaldo Cruz
            </span>
            <span className="text-[11px] text-ink-muted">5 km · 10 km</span>
          </div>

          <p className="mt-2 font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
            Corrida Noturna OC
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Programação, atrações dinâmicas e inscrição rápida no celular.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex rounded-md bg-accent px-3 py-1.5 text-[11px] font-medium text-bg">
              Fazer inscrição
            </span>
            <span className="inline-flex rounded-md border border-border bg-bg px-3 py-1.5 text-[11px] font-medium text-ink">
              Ver atrações
            </span>
          </div>
        </div>

        {/* Selos Lighthouse */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-bg p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent font-display text-xs font-bold text-accent">
              100
            </div>
            <div className="min-w-0">
              <p className="font-display text-xs font-semibold text-ink">
                100 Performance
              </p>
              <p className="text-[11px] text-ink-muted">Lighthouse</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-bg p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent font-display text-xs font-bold text-accent">
              96
            </div>
            <div className="min-w-0">
              <p className="font-display text-xs font-semibold text-ink">
                96 Acessibilidade
              </p>
              <p className="text-[11px] text-ink-muted">Lighthouse</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ApiFlowMockup() {
  const layers = ['Request', 'Routes', 'Controller', 'Service', 'Model']

  return (
    <div
      className="overflow-hidden rounded-2xl border border-border bg-bg"
      role="img"
      aria-label="Mockup de requisição API mostrando o fluxo Request, Routes, Controller, Service, Model e o disparo de e-mail via Observer"
    >
      {/* Cabeçalho estilo terminal / cliente REST */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="rounded bg-accent px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-bg">
            POST
          </span>
          <span className="font-mono text-xs font-medium text-ink">
            /api/inscricoes
          </span>
        </div>
        <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
          201 Created
        </span>
      </div>

      {/* Fluxo arquitetural */}
      <div className="space-y-5 p-5 sm:p-6">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Fluxo da API REST
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            {layers.map((layer, index) => (
              <div key={layer} className="flex items-center gap-1.5">
                <span
                  className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium ${
                    index === 0 || index === layers.length - 1
                      ? 'border-accent/40 bg-accent/10 text-accent'
                      : 'border-border bg-surface text-ink'
                  }`}
                >
                  {layer}
                </span>
                {index < layers.length - 1 && (
                  <span
                    className="font-mono text-xs font-semibold text-accent"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bloco Observer */}
        <div className="rounded-xl border border-border bg-surface/60 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
              Observer · Notificações
            </span>
            <span className="text-[11px] text-ink-muted">MySQL · Sequelize</span>
          </div>

          <div className="mt-3 space-y-1.5 font-mono text-xs text-ink">
            <p className="text-ink-muted">
              <span className="text-accent">evento:</span>{' '}
              &quot;inscricao.confirmada&quot;
            </p>
            <p>
              <span className="text-accent">observer:</span>{' '}
              EmailObserver.notify(participante)
            </p>
            <p className="text-ink-muted">
              <span className="text-accent">status:</span> e-mail validado e
              disparado
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function PhoneMockup() {
  const [theme, setTheme] = useState('light')
  const isDarkPreview = theme === 'dark'

  return (
    <figure className="flex justify-center">
      <figcaption className="sr-only">
        Mockup de tela de smartphone do aplicativo WayLog com coordenadas GPS,
        modo de deslocamento e alternância Light e Dark
      </figcaption>
      <div
        className={`w-full max-w-[300px] rounded-[2rem] border-2 p-3 transition-colors ${
          isDarkPreview
            ? 'border-ink bg-ink text-bg'
            : 'border-ink/80 bg-bg text-ink'
        }`}
      >
        {/* Entalhe superior do smartphone */}
        <div className="mb-3 flex items-center justify-between px-2 pt-1">
          <span className="font-display text-xs font-semibold">WayLog</span>
          <div
            className={`h-1.5 w-12 rounded-full ${
              isDarkPreview ? 'bg-bg/25' : 'bg-border'
            }`}
            aria-hidden="true"
          />
          <div
            className={`inline-flex rounded-full border p-0.5 text-[10px] font-medium ${
              isDarkPreview ? 'border-bg/20 bg-bg/10' : 'border-border bg-surface'
            }`}
            role="group"
            aria-label="Alternar tema da prévia do WayLog"
          >
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`cursor-pointer rounded-full px-2 py-0.5 transition-colors ${
                !isDarkPreview
                  ? 'bg-accent text-bg'
                  : 'text-bg/75 hover:text-bg'
              }`}
            >
              Light
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`cursor-pointer rounded-full px-2 py-0.5 transition-colors ${
                isDarkPreview
                  ? 'bg-accent text-bg'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Dark
            </button>
          </div>
        </div>

        {/* Card de registro de viagem */}
        <div
          className={`space-y-3.5 rounded-2xl border p-4 transition-colors ${
            isDarkPreview
              ? 'border-bg/15 bg-bg/5'
              : 'border-border bg-surface/65'
          }`}
        >
          {/* Área estilizada de foto/mapa */}
          <div
            className={`relative flex h-24 items-end justify-between rounded-xl border p-3 ${
              isDarkPreview
                ? 'border-bg/15 bg-bg/10'
                : 'border-border bg-bg'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-bg">
                ●
              </span>
              <div>
                <p className="font-display text-xs font-semibold">
                  Mirante do Parque
                </p>
                <p
                  className={`text-[10px] ${
                    isDarkPreview ? 'text-bg/70' : 'text-ink-muted'
                  }`}
                >
                  Memória registrada · SQLite
                </p>
              </div>
            </div>
          </div>

          {/* Dados de GPS e acelerômetro */}
          <div className="space-y-2 text-[11px]">
            <div
              className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                isDarkPreview ? 'border-bg/15 bg-bg/5' : 'border-border bg-bg'
              }`}
            >
              <span
                className={isDarkPreview ? 'text-bg/70' : 'text-ink-muted'}
              >
                Coordenadas GPS
              </span>
              <span className="font-mono font-medium text-accent">
                -21.79°, -50.87°
              </span>
            </div>

            <div
              className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                isDarkPreview ? 'border-bg/15 bg-bg/5' : 'border-border bg-bg'
              }`}
            >
              <span
                className={isDarkPreview ? 'text-bg/70' : 'text-ink-muted'}
              >
                Deslocamento
              </span>
              <span className="font-medium">Caminhada · Sensor</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-0.5 text-[10px]">
            <span className="font-medium text-accent">Traçar rota</span>
            <span className={isDarkPreview ? 'text-bg/60' : 'text-ink-muted'}>
              React Native · Expo
            </span>
          </div>
        </div>
      </div>
    </figure>
  )
}

export function ProjectMockup({ projectId }) {
  switch (projectId) {
    case 'landing-page-evento':
      return <BrowserMockup />
    case 'sistema-notificacoes':
      return <ApiFlowMockup />
    case 'waylog':
      return <PhoneMockup />
    default:
      return null
  }
}
