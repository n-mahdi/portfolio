/**
 * Single source of truth for personal details.
 * Edit here once; the hero, navbar, contact section, footer, SEO metadata
 * and structured data all read from this file.
 *
 * Leave a social URL as '' and its icon is hidden automatically (no dead links).
 */
export const site = {
  name: 'Nur Al Mahdi',
  shortName: 'NAM',
  headline: 'Business Analyst & Product Engineer',
  tagline:
    'Final-year Computer Engineering student majoring in Advanced Next Generation Communications, with a product mindset and an athlete’s discipline.',
  // Optional availability badge on the hero. Leave '' to hide it.
  status: '',
  email: 'nuralmahdi2@gmail.com',
  phone: '+60 11-3065 2335',
  phoneHref: 'tel:+601130652335',
  whatsappHref: 'https://wa.me/601130652335',
  // Optional: a form service URL (e.g. Formspree). When set, the contact form sends
  // straight to your inbox from the site. When empty it falls back to opening the visitor's email app.
  formEndpoint: '',
  location: 'Kuala Lumpur, Malaysia',
  resume: '/Nur_Al_Mahdi_Resume.pdf',
  resumeDownloadName: 'Nur_Al_Mahdi_Resume.pdf',
  // Public URL once deployed (used for Open Graph / canonical). Update after publishing.
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://nuralmahdi.vercel.app',
  socials: {
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
    github: '', // e.g. 'https://github.com/your-handle'
    instagram: 'https://www.instagram.com/mstudio_png',
  },
} as const;

export const proof = [
  { value: '6', label: 'Organisations worked with' },
  { value: '30+', label: 'Teams in the Wyvern Dodgeball Championship' },
  { value: 'RM11k', label: 'Prize pool, sponsored by 100 Plus' },
  { value: 'State', label: 'Level dodgeball player' },
];

export type SocialKey = 'linkedin' | 'github' | 'instagram';

/** Only socials that actually have a URL. */
export function activeSocials(): { key: SocialKey; href: string; label: string }[] {
  const labels: Record<SocialKey, string> = {
    linkedin: 'LinkedIn',
    github: 'GitHub',
    instagram: 'Instagram',
  };
  return (Object.keys(site.socials) as SocialKey[])
    .filter((k) => site.socials[k])
    .map((k) => ({ key: k, href: site.socials[k], label: labels[k] }));
}
