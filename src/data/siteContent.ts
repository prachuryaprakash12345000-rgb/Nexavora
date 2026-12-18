/**
 * SHARED NAVIGATION, SERVICES, PORTFOLIO PLACEHOLDERS & CONTENT DATA
 * ------------------------------------------------------------------
 */

export interface ServiceNavItem {
  id: string;
  number?: string;
  title: string;
  shortDesc: string;
  href: string;
  iconName:
    | 'Globe'
    | 'Megaphone'
    | 'Share2'
    | 'Mail'
    | 'FileText'
    | 'Video'
    | 'Search'
    | 'Plus';
  comingSoon?: boolean;
  isCustomCta?: boolean;
  ctaLabel: string;
}

export const SERVICE_DROPDOWN_LINKS = [
  {
    title: 'Website Development',
    subtitle: '11 categories, pages, design & features',
    href: '/services/website-development',
  },
  {
    title: 'Google & Meta Ads',
    subtitle: 'Search, YouTube, Facebook & Instagram plans',
    href: '/services/google-meta-ads',
  },
  {
    title: 'Social Media & AI Video Budget',
    subtitle: 'Social media, paid ads management & AI video',
    href: '/services/digital-marketing-budget',
  },
  {
    title: 'Email Marketing',
    subtitle: 'Campaigns for subscribers, customers & leads',
    href: '/services/email-marketing',
  },
  {
    title: 'Content Marketing',
    subtitle: 'Written, graphic & AI/Manual/Hybrid video packages',
    href: '/services/content-marketing',
  },
  {
    title: 'AI Video Ads',
    subtitle: 'Duration-based AI video ads at ₹60/sec',
    href: '/services/digital-marketing-budget#ai-video',
  },
  {
    title: 'SEO (Coming Soon)',
    subtitle: 'Rankings & organic search launch waitlist',
    href: '/services/seo',
    comingSoon: true,
  },
];

export const HOME_SERVICE_CARDS: ServiceNavItem[] = [
  {
    id: 'website-dev',
    number: '01',
    title: 'Website Development',
    shortDesc: '11 website categories with custom pages, design and features.',
    href: '/services/website-development',
    iconName: 'Globe',
    ctaLabel: 'Learn more',
  },
  {
    id: 'google-meta-ads',
    number: '02',
    title: 'Google & Meta Ads',
    shortDesc: 'Search, YouTube, Facebook and Instagram campaigns with separate budgets.',
    href: '/services/google-meta-ads',
    iconName: 'Megaphone',
    ctaLabel: 'Learn more',
  },
  {
    id: 'social-media',
    number: '03',
    title: 'Social Media Marketing',
    shortDesc: 'Content, posting and account care across your platforms.',
    href: '/services/digital-marketing-budget',
    iconName: 'Share2',
    ctaLabel: 'Learn more',
  },
  {
    id: 'email-marketing',
    number: '04',
    title: 'Email Marketing',
    shortDesc: 'Campaigns for customers, subscribers and new leads.',
    href: '/services/email-marketing',
    iconName: 'Mail',
    ctaLabel: 'Learn more',
  },
  {
    id: 'content-marketing',
    number: '05',
    title: 'Content Marketing',
    shortDesc: 'Written, graphic and video content built to your needs.',
    href: '/services/content-marketing',
    iconName: 'FileText',
    ctaLabel: 'Learn more',
  },
  {
    id: 'ai-video-ads',
    number: '06',
    title: 'AI Video Ads',
    shortDesc: 'AI, manual or hybrid videos priced by duration.',
    href: '/services/digital-marketing-budget#ai-video',
    iconName: 'Video',
    ctaLabel: 'Learn more',
  },
  {
    id: 'seo',
    number: '07',
    title: 'SEO',
    shortDesc: 'Rankings and organic traffic support.',
    href: '/services/seo',
    iconName: 'Search',
    comingSoon: true,
    ctaLabel: 'Coming Soon',
  },
  {
    id: 'custom-plan',
    title: 'Need something custom?',
    shortDesc: 'Tell us your goal and we will shape a plan.',
    href: '/contact',
    iconName: 'Plus',
    isCustomCta: true,
    ctaLabel: 'Talk to us',
  },
];

export const CALCULATOR_HUB_CARDS = [
  {
    id: 'website',
    title: 'Website Development Estimator',
    shortLabel: 'Website Estimator',
    description: 'Pick from 11 website categories, choose pages, design tier, and add-on features.',
    href: '/services/website-development',
    iconName: 'Globe' as const,
  },
  {
    id: 'ads',
    title: 'Google & Meta Ads Planner',
    shortLabel: 'Ads Budget',
    description: 'Set your campaign goal, platforms, audience targeting, and separate daily ad budgets.',
    href: '/services/google-meta-ads',
    iconName: 'Megaphone' as const,
  },
  {
    id: 'email',
    title: 'Email Marketing Calculator',
    shortLabel: 'Email Marketing',
    description: 'Estimate email campaign fees by contact list size, campaign volume, and support extras.',
    href: '/services/email-marketing',
    iconName: 'Mail' as const,
  },
  {
    id: 'content',
    title: 'Content Package Builder',
    shortLabel: 'Content Marketing',
    description: 'Combine written articles, social graphics, strategy, and AI/Manual/Hybrid videos.',
    href: '/services/content-marketing',
    iconName: 'FileText' as const,
  },
  {
    id: 'dm-budget',
    title: 'Digital Marketing Budget Calculator',
    shortLabel: 'Digital Marketing Budget',
    description: 'Plan monthly social media, paid ads management, separate ad budget, and AI video ads.',
    href: '/services/digital-marketing-budget',
    iconName: 'Share2' as const,
  },
];

/**
 * TODO (Owner): Replace these 4 placeholder tiles with real client projects,
 * screenshots, and outcomes once approved for public display. Do not add invented clients.
 */
export const PORTFOLIO_PLACEHOLDERS = [
  {
    id: 'portfolio-website',
    title: 'Business website',
    category: 'Web Development',
  },
  {
    id: 'portfolio-ads',
    title: 'Ad campaign',
    category: 'Google & Meta Ads',
  },
  {
    id: 'portfolio-social',
    title: 'Social media',
    category: 'Social Growth',
  },
  {
    id: 'portfolio-email',
    title: 'Email campaign',
    category: 'Retention & Leads',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Choose',
    description: 'Pick your goal, platforms and services.',
  },
  {
    number: '02',
    title: 'Customize',
    description: 'Set audience, quantity, budget and features.',
  },
  {
    number: '03',
    title: 'Estimate',
    description: 'See a clear estimate with fees and ad spend apart.',
  },
  {
    number: '04',
    title: 'Enquire',
    description: 'Send on WhatsApp. We confirm scope and price.',
  },
];

export const TRUST_POINTS = [
  {
    title: 'Transparent pricing',
    description: 'No hidden service fees.',
  },
  {
    title: 'Separate ad budgets',
    description: 'You control platform spend.',
  },
  {
    title: 'Tested delivery',
    description: 'Quality check before handoff.',
  },
  {
    title: 'Dedicated support',
    description: 'Direct WhatsApp contact.',
  },
];
