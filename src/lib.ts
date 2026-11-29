/** Prefix an internal path with the configured base (needed for GitHub Pages project sites). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = path.replace(/^\//, '');
  return p ? `${base}/${p}` : `${base}/`;
}

export const nav = [
  { href: '', label: 'Home' },
  { href: 'design', label: 'Design' },
  { href: 'tourettes', label: "About Tourette's" },
  { href: 'contribute', label: 'Contribute Data' },
  { href: 'contact', label: 'Contact' },
];
