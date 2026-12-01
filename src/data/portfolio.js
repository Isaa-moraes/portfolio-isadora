export const PROFILE = {
  name: 'Isadora Aquino Moraes',
  role: 'Desenvolvedora de Sistemas',
  location: 'Osvaldo Cruz, SP',
  about:
    'Sou Isadora Aquino Moraes, estudante do curso Técnico em Desenvolvimento de Sistemas no SENAI-SP, em Osvaldo Cruz (SP). Gosto de construir aplicações práticas que resolvem problemas do dia a dia, passando pela interface web, aplicativos móveis e APIs no back-end. Já desenvolvi desde uma landing page instalável com pontuação máxima de performance até um aplicativo de viagens integrado a GPS, câmera e banco de dados local.',
  quote: 'A truly kind act always generates more kindness.',
}

export const HERO_HIGHLIGHTS = [
  {
    label: 'Formação',
    value: 'Curso Técnico em Desenvolvimento de Sistemas — SENAI-SP',
  },
  {
    label: 'Foco',
    value: 'Web, Mobile e Back-End',
  },
  {
    label: 'Localização',
    value: 'Osvaldo Cruz, SP',
    accent: true,
  },
]

export const CONTACT = {
  email: 'isadora.a.moraes@aluno.senai.br',
  githubUrl: 'https://github.com/Isaa-moraes',
  githubLabel: 'github.com/Isaa-moraes',
  linkedinUrl: 'https://www.linkedin.com/in/isadora-moraes-31aa1b417/',
  linkedinLabel: 'linkedin.com/in/isadora-moraes-31aa1b417',
}

export const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre mim' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#tecnologias', label: 'Tecnologias' },
  { href: '#contato', label: 'Contato' },
]

export const PROJECTS = [
  {
    id: 'landing-page-evento',
    title: 'Landing page de evento',
    details: [
      {
        label: 'O que é',
        text: 'Página de divulgação e inscrições para a Corrida Noturna OC, desenvolvida para funcionar bem no celular e ser instalável como aplicativo (PWA).',
      },
      {
        label: 'O que eu fiz',
        text: 'Criei a interface responsiva e acessível (alcançando nota 100 em Performance e 96 em Acessibilidade no Lighthouse), estruturei a lista dinâmica de atrações e programei o formulário de inscrição interativo.',
      },
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'PWA'],
    liveUrl: 'https://lp-evento-isadora.vercel.app/',
    codeUrl: 'https://github.com/Isaa-moraes/lp-evento-isadora',
  },
  {
    id: 'sistema-notificacoes',
    title: 'Sistema de Notificações (projeto em grupo)',
    details: [
      {
        label: 'O que é',
        text: 'API REST desenvolvida em equipe para gerenciar eventos, participantes, inscrições e o disparo automático de notificações por e-mail.',
      },
      {
        label: 'A minha parte',
        text: 'Desenvolvi e organizei rotas da API, implementei a validação do envio das notificações e realizei os testes completos dos endpoints usando o Postman.',
      },
    ],
    technologies: ['Node.js', 'Express.js', 'MySQL', 'Sequelize', 'Swagger'],
    codeUrl: 'https://github.com/Elo-Carvalho-senai/notificacoes-api-grupo3',
  },
  {
    id: 'waylog',
    title: 'WayLog — Rede Social e Diário de Viagens',
    details: [
      {
        label: 'O que é',
        text: 'Aplicativo móvel que une rede social e diário de viagens para registrar fotos, memórias e a localização exata de cada passeio, permitindo traçar rotas até os lugares publicados.',
      },
      {
        label: 'O que eu fiz',
        text: 'Desenvolvi o app completo de forma individual, desde a prototipação de telas (com temas Light e Dark) até a programação do banco de dados local (SQLite), captura de fotos pela câmera, leitura de GPS, detecção de movimento via acelerômetro e envio de notificações locais.',
      },
    ],
    technologies: [
      'React Native',
      'Expo',
      'TypeScript',
      'SQLite',
      'AsyncStorage',
      'Git/GitHub',
    ],
    codeUrl: 'https://github.com/Isaa-moraes/WayLog',
  },
]

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Front-End',
    icon: 'globe',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Vite',
      'Tailwind CSS',
      'PWA',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    icon: 'smartphone',
    items: ['React Native', 'Expo'],
  },
  {
    id: 'backend',
    title: 'Back-End e Banco de Dados',
    icon: 'database',
    items: ['Node.js', 'Express.js', 'MySQL', 'Sequelize', 'SQLite'],
  },
  {
    id: 'tools',
    title: 'Ferramentas e Design',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'Postman', 'Figma'],
  },
]
