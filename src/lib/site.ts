// Site-wide settings and helpers. Edit SITE to change name/intro/contact.
export const SITE = {
  name: 'Raymond Kim',
  title: 'Raymond Kim',
  description:
    'Database developer in Austin, TX, with experience across the data center, finance, and oil and gas industries. Moving into data engineering.',
  tagline: 'Data Engineering · Austin, TX',
  email: 'raymondkimdev@gmail.com',
  linkedin: 'https://www.linkedin.com/in/raykim02',
  github: 'https://github.com/raykim02',
};

export const NAV = [
  { href: '/', label: 'About' },
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/certifications', label: 'Certifications' },
];

/** Prefix an internal path with the configured base (e.g. /portfolio). */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** "Mar 2026" */
export function monthYear(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
