export const siteConfig = {
  brandName: 'NO FOUND®',
  shortName: 'NO FOUND',
  tagline:
    'AI Innovation | Digital Experiences | Software Engineering | Creative Technology',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://nofound-my3q1bbyw-jay-f6ac.vercel.app',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'nofound2510@gmail.com',
  projectsEmail: process.env.NEXT_PUBLIC_PROJECTS_EMAIL || 'nofound2510@gmail.com',
  year: 2026,
  socials: [
    {
      label: 'LinkedIn',
      short: 'LI',
      href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || 'https://www.linkedin.com/company/no-found007/',
    },
    {
      label: 'Instagram',
      short: 'IG',
      href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || 'https://www.instagram.com/nofound2510?jplx=dDF3YXExemNscWFk',
    },
  ],
} as const;

export const navLinks = [
  { id: 'hero', number: '01', label: 'Home', href: '#hero' },
  { id: 'about', number: '02', label: 'About', href: '#about' },
  { id: 'services', number: '03', label: 'Services', href: '#services' },
  { id: 'projects', number: '04', label: 'Projects', href: '#projects' },
  { id: 'ai-lab', number: '05', label: 'AI Lab', href: '#ai-lab' },
  { id: 'contact', number: '06', label: 'Contact', href: '#contact' },
] as const;
