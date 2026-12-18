/**
 * SINGLE SOURCE OF TRUTH FOR ALL SERVICE & CALCULATOR PRICING (INR)
 * -----------------------------------------------------------------
 * Edit numbers or labels in this file to update calculator estimates
 * and pricing displays across the entire NEXAVORA website.
 */

// ==========================================
// 1. WEBSITE DEVELOPMENT (/services/website-development)
// ==========================================
export interface WebsiteCategoryOption {
  id: string;
  label: string;
  basePrice: number;
  note?: string;
}

export interface WebsiteDesignOption {
  id: string;
  label: string;
  price: number;
  badgeText: string;
}

export interface WebsiteFeatureOption {
  id: string;
  label: string;
  price: number;
  tierHint?: 'GO' | 'PRO';
}

export const WEBSITE_PRICING = {
  basePrice: 6000,
  includedPagesCount: 3,
  extraPagePrice: 500,
  maintenanceNote: 'Discuss in quotation',

  categories: [
    { id: 'business', label: 'Business', basePrice: 6000 },
    { id: 'portfolio', label: 'Portfolio', basePrice: 6000 },
    {
      id: 'ecommerce',
      label: 'E-commerce',
      basePrice: 6000,
      note: 'Basic version / catalogue / listing',
    },
    { id: 'landing', label: 'Landing page', basePrice: 6000 },
    {
      id: 'blog-news',
      label: 'Blog / News',
      basePrice: 6000,
      note: 'Basic version / catalogue / listing',
    },
    {
      id: 'healthcare',
      label: 'Healthcare',
      basePrice: 6000,
      note: 'Basic version / catalogue / listing',
    },
    {
      id: 'education',
      label: 'Education',
      basePrice: 6000,
      note: 'Basic version / catalogue / listing',
    },
    {
      id: 'restaurant',
      label: 'Restaurant',
      basePrice: 6000,
      note: 'Basic version / catalogue / listing',
    },
    {
      id: 'real-estate',
      label: 'Real estate',
      basePrice: 6000,
      note: 'Basic version / catalogue / listing',
    },
    {
      id: 'event',
      label: 'Event',
      basePrice: 6000,
      note: 'Basic version / catalogue / listing',
    },
    {
      id: 'custom',
      label: 'Custom',
      basePrice: 6000,
      note: 'From ₹6,000, scope approved before pricing',
    },
  ] as WebsiteCategoryOption[],

  pages: [
    'Home',
    'About Us',
    'Services',
    'Contact Us',
    'Gallery',
    'Blog',
    'Testimonials',
    'FAQ',
    'Pricing',
    'Team',
    'Privacy Policy',
    'Terms & Conditions',
  ],

  designs: [
    { id: 'basic', label: 'Basic', price: 0, badgeText: 'included' },
    { id: 'modern', label: 'Modern', price: 1500, badgeText: '+₹1,500' },
    { id: 'premium', label: 'Premium', price: 3000, badgeText: '+₹3,000' },
    { id: 'custom', label: 'Custom', price: 5000, badgeText: '+₹5,000' },
  ] as WebsiteDesignOption[],

  features: [
    { id: 'appointment', label: 'Appointment request', price: 1500, tierHint: 'GO' },
    { id: 'google-maps', label: 'Google Maps', price: 300 },
    { id: 'social-media', label: 'Social media integration', price: 300 },
    { id: 'gallery', label: 'Gallery', price: 500 },
    { id: 'blog-system', label: 'Blog system', price: 1000, tierHint: 'GO' },
    { id: 'product-catalog', label: 'Product catalog', price: 1500, tierHint: 'GO' },
    { id: 'supabase-db', label: 'Supabase database', price: 2000, tierHint: 'GO' },
    { id: 'login-system', label: 'Login system', price: 2000, tierHint: 'GO' },
    { id: 'admin-dashboard', label: 'Admin dashboard', price: 2500, tierHint: 'GO' },
    { id: 'payment-gateway', label: 'Payment gateway', price: 2500, tierHint: 'PRO' },
    { id: 'cart-orders', label: 'Cart & order management', price: 3000, tierHint: 'PRO' },
    { id: 'multi-language', label: 'Multi-language', price: 1500 },
  ] as WebsiteFeatureOption[],

  plans: [
    {
      level: 'BASIC' as const,
      name: 'Basic',
      priceRange: '₹6,000+',
      rangeSubtext: 'Basic ₹6,000 onwards',
      description: 'Business sites, portfolios, landing pages and simple blogs.',
      skills: 'AI-assisted build · Responsive · Basic SEO setup',
      suitableFor: [
        'Local businesses & clinics needing an online presence',
        'Personal portfolios, event pages & product landing pages',
        'Mobile-responsive pages with WhatsApp & inquiry links',
      ],
    },
    {
      level: 'GO' as const,
      name: 'Go',
      priceRange: '₹12,000–₹20,000',
      rangeSubtext: 'Go ₹12,000 to ₹20,000',
      description: 'Booking, admin dashboards, login and database-backed sites.',
      skills: 'React · Supabase · Authentication',
      suitableFor: [
        'Appointment & service booking websites',
        'Dynamic product catalogues & CMS blog portals',
        'Member login systems & custom admin dashboards',
      ],
    },
    {
      level: 'PRO' as const,
      name: 'Pro',
      priceRange: '₹20,000+',
      rangeSubtext: 'Pro ₹20,000 onwards',
      description: 'E-commerce, payments and custom web applications.',
      skills: 'Advanced backend · Payments · Security',
      suitableFor: [
        'Full e-commerce stores with cart & order workflows',
        'Online payment gateway integration',
        'Custom multi-role web applications & tailored platforms',
      ],
    },
  ],
};

// ==========================================
// 2. GOOGLE & META ADS (/services/google-meta-ads)
// ==========================================
export const ADS_PRICING = {
  minDailyBudget: 100,
  maxDailyBudget: 10000,
  dailyStep: 50,
  defaultGoogleDaily: 200,
  defaultMetaDaily: 300,
  minDays: 1,
  maxDays: 90,
  defaultDays: 30,

  goals: [
    {
      id: 'brand-awareness',
      label: 'Brand Awareness',
      example: 'A new café introduces its opening week.',
    },
    {
      id: 'website-traffic',
      label: 'Website Traffic',
      example: 'A shop invites people to browse a new range.',
    },
    {
      id: 'leads-enquiries',
      label: 'Leads & Enquiries',
      example: 'A clinic offers an easy appointment request.',
    },
    {
      id: 'sales-conversions',
      label: 'Sales & Conversions',
      example: 'A store promotes a best-selling product.',
    },
    {
      id: 'app-promotion',
      label: 'App Promotion',
      example: 'A delivery app highlights a first order.',
    },
    {
      id: 'video-views',
      label: 'Video Views & Engagement',
      example: 'A studio shares a short class preview.',
    },
  ],

  platformGroups: [
    {
      id: 'google',
      label: 'Google Ads',
      budgetGroup: 'google' as const,
      formats: ['Search Ads', 'Display Ads', 'YouTube Video Ads', 'Performance Max'],
    },
    {
      id: 'facebook',
      label: 'Facebook Ads',
      budgetGroup: 'meta' as const,
      formats: ['Feed', 'Stories & Reels', 'Carousel', 'Lead Form', 'Messenger'],
    },
    {
      id: 'instagram',
      label: 'Instagram Ads',
      budgetGroup: 'meta' as const,
      formats: ['Feed', 'Stories & Reels', 'Carousel'],
    },
  ],

  audienceScopes: [
    'Local Customers',
    'State Level',
    'India-wide',
    'International',
    'Custom Audience',
  ],
};

// ==========================================
// 3. EMAIL MARKETING (/services/email-marketing)
// ==========================================
export interface EmailContactTier {
  id: string;
  label: string;
  contacts: number | null; // null = Custom
  price: number | null;    // null = Quoted separately
}

export const EMAIL_PRICING = {
  contentPricePerCampaign: 250,
  defaultCampaignQty: 4,
  quickCampaignChips: [1, 2, 4, 8, 12],

  audiences: [
    'Existing Customers',
    'New Potential Customers',
    'Website Subscribers',
    'Leads & Enquiries',
    'All Contacts',
  ],

  contactTiers: [
    { id: '500', label: '500', contacts: 500, price: 300 },
    { id: '1000', label: '1,000', contacts: 1000, price: 500 },
    { id: '2500', label: '2,500', contacts: 2500, price: 900 },
    { id: '5000', label: '5,000', contacts: 5000, price: 1500 },
    { id: '10000', label: '10,000', contacts: 10000, price: 2500 },
    { id: 'custom', label: 'Custom', contacts: null, price: null },
  ] as EmailContactTier[],

  contentTypes: [
    'Promotional Offers & Discounts',
    'New Product / Service Launch',
    'Company Updates & Announcements',
    'Weekly / Monthly Newsletter',
    'Event Invitations',
    'Follow-up & Reminder Emails',
    'Welcome Emails',
  ],

  schedules: [
    'One-time Campaign',
    'Daily',
    'Weekly',
    'Monthly',
    'Custom Schedule',
  ],

  additionalServices: [
    { id: 'design', label: 'Email Design & Creation', price: 500 },
    { id: 'management', label: 'Campaign Management', price: 700 },
    { id: 'automation', label: 'Email Automation', price: 1000 },
    { id: 'report', label: 'Performance Report', price: 300 },
  ],
};

// ==========================================
// 4. CONTENT MARKETING (/services/content-marketing)
// ==========================================
export interface ContentLineOption {
  id: string;
  label: string;
  price: number;
  unitLabel: string;
}

export type VideoProductionType = 'ai' | 'manual' | 'hybrid';

export interface VideoDurationRow {
  id: string;
  label: string;
  isLongForm: boolean;
  prices: Record<VideoProductionType, number | null>;
  displayRanges?: Record<VideoProductionType, string>;
}

export interface VideoAddonOption {
  id: string;
  label: string;
  price: number;
  fromPrefix?: boolean;
}

export const CONTENT_PRICING = {
  goals: [
    'Brand Awareness',
    'Website Traffic',
    'Generate Leads',
    'Customer Engagement',
    'Promote Products',
    'Brand Authority',
  ],

  platforms: [
    'Instagram',
    'Facebook',
    'YouTube',
    'LinkedIn',
    'Website / Blog',
    'X',
  ],

  written: [
    { id: 'caption', label: 'Social Media Caption', price: 50, unitLabel: 'caption' },
    { id: 'edu-post', label: 'Educational Post', price: 100, unitLabel: 'post' },
    { id: 'blog-500', label: 'Blog Article (500 words)', price: 400, unitLabel: 'article' },
    { id: 'blog-1000', label: 'Blog Article (1,000 words)', price: 700, unitLabel: 'article' },
    { id: 'product-article', label: 'Product/Service Article', price: 250, unitLabel: 'article' },
    { id: 'web-content', label: 'Website Content', price: 300, unitLabel: 'page' },
    { id: 'case-study', label: 'Case Study', price: 500, unitLabel: 'study' },
    { id: 'news-update', label: 'Industry News Update', price: 100, unitLabel: 'update' },
    { id: 'video-script', label: 'Video Script (up to 60 sec)', price: 150, unitLabel: 'script' },
  ] as ContentLineOption[],

  graphic: [
    { id: 'simple-post', label: 'Simple Social Post', price: 100, unitLabel: 'post' },
    { id: 'promo-post', label: 'Promotional Post', price: 150, unitLabel: 'post' },
    { id: 'carousel', label: 'Carousel Design', price: 100, unitLabel: 'slide' },
    { id: 'infographic', label: 'Infographic', price: 250, unitLabel: 'graphic' },
    { id: 'story-design', label: 'Instagram Story Design', price: 80, unitLabel: 'story' },
    { id: 'yt-thumbnail', label: 'YouTube Thumbnail', price: 150, unitLabel: 'thumbnail' },
  ] as ContentLineOption[],

  additional: [
    { id: 'strategy', label: 'Content Strategy', price: 500, unitLabel: 'project', mode: 'toggle' as const },
    { id: 'keyword-research', label: 'Keyword Research', price: 500, unitLabel: 'project', mode: 'toggle' as const },
    { id: 'seo-opt', label: 'SEO Optimization', price: 100, unitLabel: 'article', mode: 'qty' as const },
    { id: 'calendar', label: 'Content Calendar', price: 300, unitLabel: 'month', mode: 'toggle' as const },
    { id: 'publishing', label: 'Content Publishing', price: 20, unitLabel: 'post', mode: 'qty' as const },
    { id: 'proofreading', label: 'Editing & Proofreading', price: 50, unitLabel: '500 words', mode: 'qty' as const },
    { id: 'monthly-report', label: 'Monthly Performance Report', price: 300, unitLabel: 'month', mode: 'toggle' as const },
  ],

  videoFormats: [
    'Reels / Shorts',
    'YouTube Video',
    'Facebook Video',
    'Instagram Story',
    'Promotional Video Ad',
    'Educational / Explainer',
    'Product Showcase Video',
    'Custom Format',
  ],

  videoProductionTypes: [
    { id: 'ai' as const, label: 'AI Generated' },
    { id: 'manual' as const, label: 'Manual Editing' },
    { id: 'hybrid' as const, label: 'Hybrid' },
  ],

  videoDurations: [
    {
      id: '15s',
      label: '15 sec',
      isLongForm: false,
      prices: { ai: 900, manual: 500, hybrid: 800 },
    },
    {
      id: '30s',
      label: '30 sec',
      isLongForm: false,
      prices: { ai: 1800, manual: 800, hybrid: 1200 },
    },
    {
      id: '45s',
      label: '45 sec',
      isLongForm: false,
      prices: { ai: 2700, manual: 1100, hybrid: 1600 },
    },
    {
      id: '60s',
      label: '60 sec',
      isLongForm: false,
      prices: { ai: 3600, manual: 1500, hybrid: 2200 },
    },
    {
      id: '90s',
      label: '90 sec',
      isLongForm: false,
      prices: { ai: 5400, manual: 2000, hybrid: 2800 },
    },
    {
      id: '2m',
      label: '2 min',
      isLongForm: false,
      prices: { ai: 7200, manual: 2500, hybrid: 3500 },
    },
    {
      id: '3-5m',
      label: '3 to 5 min',
      isLongForm: true,
      prices: { ai: null, manual: null, hybrid: null },
      displayRanges: {
        ai: 'Custom',
        manual: '₹5,000 to ₹6,000',
        hybrid: '₹5,000 to ₹8,000',
      },
    },
    {
      id: '5-10m',
      label: '5 to 10 min',
      isLongForm: true,
      prices: { ai: null, manual: null, hybrid: null },
      displayRanges: {
        ai: 'Custom',
        manual: '₹7,000 to ₹12,000',
        hybrid: '₹9,000 to ₹15,000',
      },
    },
  ] as VideoDurationRow[],

  videoAddons: [
    { id: 'text-captions', label: 'Text & Captions', price: 100 },
    { id: 'ai-voiceover', label: 'AI Voiceover', price: 150 },
    { id: 'human-voiceover', label: 'Human Voiceover', price: 500, fromPrefix: true },
    { id: 'bg-music', label: 'Background Music', price: 100 },
    { id: 'logo-branding', label: 'Logo & Branding', price: 100 },
    { id: 'transitions', label: 'Transitions & Effects', price: 200 },
    { id: 'stock-footage', label: 'Stock Footage', price: 200, fromPrefix: true },
    { id: 'subtitles', label: 'Subtitles', price: 100 },
    { id: 'thumbnail', label: 'Thumbnail Design', price: 150 },
    { id: 'script-writing', label: 'Script Writing', price: 150 },
  ] as VideoAddonOption[],

  disclaimer:
    'All prices are proposed introductory rates for demonstration. Final quotations may vary with complexity, quantity, revisions and third-party tool costs. Taxes and paid third-party services may be charged separately.',
};

// ==========================================
// 5. DIGITAL MARKETING BUDGET (/services/digital-marketing-budget)
// ==========================================
export const DM_BUDGET_PRICING = {
  social: {
    pricePerPlatform: 500,
    pricePerMonthlyPost: 125,
    weeksPerMonth: 4,
    platforms: ['Instagram', 'Facebook', 'YouTube', 'LinkedIn', 'X'],
    formats: [
      'Graphics',
      'Carousel',
      'Reels / Videos',
      'YouTube Shorts',
      'Stories',
      'Festival Posts',
      'Promotional Posts',
      'Captions',
      'Hashtag Research',
    ],
    accountManagement: [
      'Profile Optimization',
      'Content Calendar',
      'Post Scheduling',
      'Content Publishing',
      'Comment Management',
      'Message Management',
      'Community Management',
      'Monthly Performance Report',
    ],
  },

  paidAds: {
    managementFeePerChannel: 500,
    channels: [
      'Facebook',
      'Instagram',
      'Google',
      'YouTube',
      'LinkedIn',
      'X Ads',
    ],
    services: [
      'Campaign Setup',
      'Audience Targeting',
      'Ad Creative Design',
      'Campaign Management',
      'Monitoring',
      'Optimization',
      'Conversion Tracking',
      'Retargeting',
      'Performance Reports',
    ],
  },

  aiVideo: {
    pricePerSecond: 60,
    durationChips: [15, 25, 35, 45, 60, 90, 120],
  },
};
