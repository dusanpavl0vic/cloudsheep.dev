/** Jedino mesto za kontakt i domen. Kad dobiješ mejl na svom domenu, promeni samo `email`. */
export const SITE = {
  name: 'CloudSheep',
  url: 'https://cloudsheep.dev',
  owner: 'Dušan Pavlović',
  email: 'cloudsheep.dev016@gmail.com',
  github: 'https://github.com/dusanpavl0vic',
  linkedin: 'https://www.linkedin.com/in/dusan-pavlovic-41b905194',
  timeZone: 'Europe/Belgrade',
} as const

export const ROUTES = {
  home: '/',
  studio: '/#studio',
  services: '/#services',
  faq: '/#faq',
  estimator: '/#estimator',
  stack: '/#stack',
  projects: '/projects',
  tools: '/tools',
  notes: '/notes',
  contact: '/contact',
} as const

export const projectPath = (slug: string) => `${ROUTES.projects}/${slug}`
export const toolPath = (slug: string) => `${ROUTES.tools}/${slug}`
export const notePath = (slug: string) => `${ROUTES.notes}/${slug}`
