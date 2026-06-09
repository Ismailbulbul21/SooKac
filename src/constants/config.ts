export const SUPPORT_EMAIL = 'ismailbulbul381@gmail.com'

export const LEGAL_URLS = {
  privacy: 'https://sookac.vercel.app/privacy',
  terms: 'https://sookac.vercel.app/terms',
  deletion: 'https://sookac.vercel.app/data-deletion',
  contact: 'https://sookac.vercel.app/contact',
} as const

export const NAV_LINKS = [
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
  { label: 'Data & Deletion', path: '/data-deletion' },
  { label: 'Contact', path: '/contact' },
] as const
