import { getEntry } from 'astro:content';

export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('src/data/site.json is missing or does not match src/content.config.ts.');
  return entry.data;
}

/** Contact links that really exist, best first: Messenger, then phone, then email. Never invent one. */
export function primaryContact(s: Awaited<ReturnType<typeof getSite>>) {
  if (s.messenger) return { href: s.messenger, label: 'Message us' };
  if (s.facebook) return { href: s.facebook, label: 'Message us' };
  if (s.phone) return { href: `tel:${s.phone.replace(/[^+\d]/g, '')}`, label: 'Call us' };
  if (s.email) return { href: `mailto:${s.email}`, label: 'Email us' };
  return null;
}
