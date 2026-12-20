export type SocialId =
  | 'github'
  | 'linkedin'
  | 'whatsapp'
  | 'instagram'
  | 'threads'
  | 'x'
  | 'facebook';

export interface SocialProfile {
  id: SocialId;
  name: string;
  handle: string;
  tagline: string;
  url: string;
}

export const CONTACT_EMAIL = 'kalanam890@gmail.com';
export const CONTACT_PHONE_DISPLAY = '+94 70 201 8278';
export const CONTACT_PHONE_TEL = '+94702018278';
export const CV_URL = 'assets/cv/Kalana_Warnakulasooriya_CV.pdf?v=20261220';
export const CV_FILENAME = 'Kalana_Warnakulasooriya_CV.pdf';

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'kalana-madhumalka',
    tagline: 'Career milestones & enterprise engineering',
    url: 'https://www.linkedin.com/in/kalana-madhumalka-19b787334'
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@KalanaMW',
    tagline: 'Repositories, full-stack apps & code',
    url: 'https://github.com/KalanaMW'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: '+94 70 201 8278',
    tagline: 'Direct chat & quick collaborations',
    url: 'https://wa.me/94702018278'
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@kalana_mw',
    tagline: 'Life, events & campus moments',
    url: 'https://www.instagram.com/kalana_mw/'
  },
  {
    id: 'threads',
    name: 'Threads',
    handle: '@kalana_mw',
    tagline: 'Short tech thoughts & updates',
    url: 'https://www.threads.com/@kalana_mw'
  },
  {
    id: 'x',
    name: 'X',
    handle: '@kalanamadhumal1',
    tagline: 'Dev community & tech discussions',
    url: 'https://x.com/kalanamadhumal1'
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'kalana.mwarnakulasooriya',
    tagline: 'Community & personal updates',
    url: 'https://www.facebook.com/kalana.mwarnakulasooriya/'
  }
];
