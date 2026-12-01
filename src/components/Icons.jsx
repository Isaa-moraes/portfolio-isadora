function IconBase({ children, className = 'w-4 h-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function ArrowUpRightIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </IconBase>
  )
}

export function MailIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </IconBase>
  )
}

export function CopyIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </IconBase>
  )
}

export function CheckIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M20 6 9 17l-5-5" />
    </IconBase>
  )
}

export function GithubIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </IconBase>
  )
}

export function LinkedinIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </IconBase>
  )
}

export function CategoryIcon({ name, className = 'w-5 h-5' }) {
  switch (name) {
    case 'globe':
      return (
        <IconBase className={className}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </IconBase>
      )
    case 'smartphone':
      return (
        <IconBase className={className}>
          <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
          <path d="M12 18h.01" />
        </IconBase>
      )
    case 'database':
      return (
        <IconBase className={className}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14a9 3 0 0 0 18 0V5" />
          <path d="M3 12a9 3 0 0 0 18 0" />
        </IconBase>
      )
    case 'wrench':
      return (
        <IconBase className={className}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </IconBase>
      )
    default:
      return null
  }
}

export function TechIcon({ name, className = 'w-3.5 h-3.5' }) {
  switch (name) {
    case 'HTML':
      return (
        <IconBase className={className}>
          <path d="m10 17-5-5 5-5" />
          <path d="m14 7 5 5-5 5" />
        </IconBase>
      )
    case 'CSS':
      return (
        <IconBase className={className}>
          <path d="M4 9h16" />
          <path d="M4 15h16" />
          <path d="M10 3 8 21" />
          <path d="M16 3l-2 18" />
        </IconBase>
      )
    case 'JavaScript':
      return (
        <IconBase className={className}>
          <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
          <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
        </IconBase>
      )
    case 'TypeScript':
      return (
        <IconBase className={className}>
          <rect width="18" height="18" x="3" y="3" rx="3" />
          <path d="M7 9h6" />
          <path d="M10 9v7" />
          <path d="M17 11.5c0-.83-.67-1.5-1.5-1.5S14 10.67 14 11.5c0 .75.6 1.1 1.5 1.35.9.25 1.5.6 1.5 1.4 0 .97-.67 1.75-1.5 1.75S14 15.22 14 14.25" />
        </IconBase>
      )
    case 'React':
    case 'React Native':
      return (
        <IconBase className={className}>
          <circle cx="12" cy="12" r="2" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)" />
        </IconBase>
      )
    case 'Vite':
      return (
        <IconBase className={className}>
          <path d="M13 2 4 14h7l-1 8 10-12h-7z" />
        </IconBase>
      )
    case 'Tailwind CSS':
      return (
        <IconBase className={className}>
          <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
          <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
          <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
        </IconBase>
      )
    case 'PWA':
      return (
        <IconBase className={className}>
          <rect width="16" height="14" x="4" y="3" rx="2" />
          <path d="M12 11v6" />
          <path d="m9.5 14.5 2.5 2.5 2.5-2.5" />
        </IconBase>
      )
    case 'Expo':
      return (
        <IconBase className={className}>
          <path d="M12 4 3 19h4.5l4.5-7.5L16.5 19H21L12 4Z" />
        </IconBase>
      )
    case 'Node.js':
      return (
        <IconBase className={className}>
          <path d="M12 2 4 6.5v11L12 22l8-4.5v-11Z" />
          <path d="m9.5 14.5v-5l5 5v-5" />
        </IconBase>
      )
    case 'Express.js':
      return (
        <IconBase className={className}>
          <rect width="20" height="8" x="2" y="4" rx="2" />
          <rect width="20" height="8" x="2" y="14" rx="2" />
          <path d="M6 8h.01" />
          <path d="M6 18h.01" />
        </IconBase>
      )
    case 'MySQL':
    case 'SQLite':
      return (
        <IconBase className={className}>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14a8 3 0 0 0 16 0V5" />
          <path d="M4 12a8 3 0 0 0 16 0" />
        </IconBase>
      )
    case 'Sequelize':
      return (
        <IconBase className={className}>
          <rect width="7" height="7" x="3" y="3" rx="1.5" />
          <rect width="7" height="7" x="14" y="14" rx="1.5" />
          <path d="M10 6.5h4a2 2 0 0 1 2 2V14" />
          <path d="M6.5 10v4a2 2 0 0 0 2 2H14" />
        </IconBase>
      )
    case 'Git':
      return (
        <IconBase className={className}>
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="8" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <path d="M6 8.5v7" />
          <path d="M15.5 8H11a3 3 0 0 0-3 3v4.5" />
        </IconBase>
      )
    case 'GitHub':
      return <GithubIcon className={className} />
    case 'Postman':
      return (
        <IconBase className={className}>
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </IconBase>
      )
    case 'Figma':
      return (
        <IconBase className={className}>
          <path d="M9 3h3a3 3 0 0 1 0 6H9a3 3 0 0 1 0-6Z" />
          <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3Z" />
          <circle cx="15" cy="12" r="3" />
          <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" />
        </IconBase>
      )
    default:
      return (
        <IconBase className={className}>
          <circle cx="12" cy="12" r="3" />
        </IconBase>
      )
  }
}
