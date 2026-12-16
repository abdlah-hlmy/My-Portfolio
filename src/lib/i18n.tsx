'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { Faq, Project, Service, SiteSettings } from '@/types';

export type Language = 'ar' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  isEn: boolean;
  isChangingLanguage: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'ar',
  setLang: () => {},
  toggleLang: () => {},
  isEn: false,
  isChangingLanguage: false,
});

const LANG_STORAGE_KEY = 'abdullah_portfolio_lang';

export function LanguageProvider({
  children,
  initialLang = 'ar',
}: {
  children: React.ReactNode;
  initialLang?: Language;
}) {
  const intlLocale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isChangingLanguage, setIsChangingLanguage] = useState(false);

  const lang: Language =
    intlLocale === 'en' || intlLocale === 'ar' ? intlLocale : initialLang;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
  }, [lang]);

  const setLang = (next: Language) => {
    if (next === lang) return;

    setIsChangingLanguage(true);
    document.documentElement.lang = next;
    document.documentElement.dir = next === 'en' ? 'ltr' : 'rtl';

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }

    router.replace(pathname || '/', { locale: next });
  };

  const toggleLang = () => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  };

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLang, isEn: lang === 'en', isChangingLanguage }}
    >
      {children}
      {isChangingLanguage && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#F7F6F0]/92 backdrop-blur-sm"
          role="status"
          aria-live="polite"
          aria-label={lang === 'en' ? 'Loading Arabic page' : 'Loading English page'}
        >
          <div className="flex flex-col items-center gap-3 text-[#173B5D]">
            <span className="w-10 h-10 rounded-full border-4 border-[#35B5DC]/25 border-t-[#35B5DC] animate-spin" />
            <span className="text-sm font-bold">
              {lang === 'en' ? 'جارٍ تحميل العربية...' : 'Loading English...'}
            </span>
          </div>
        </div>
      )}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

// --- Bilingual Content Dictionaries for Dynamic Seed Records ---

const PROJECT_EN: Record<string, Partial<Project>> = {
  'masar-alsadad': {
    title: 'Masar Al Sadad — Loan and Debt Settlement Platform in Saudi Arabia',
    short_description: 'A Saudi platform helping visitors understand loan repayment, debt settlement, credit delinquency, and enforcement files.',
    description:
      'A financial services platform built for «Masar Al Sadad» in Saudi Arabia. The platform guides visitors through loan repayment, debt settlement, installment consolidation, credit delinquency, and enforcement requests, explaining the required documents and helping users compare the full cost and terms before taking action.',
    category: 'Financial Platform & SEO',
    client_name: 'Masar Al Sadad — Saudi Arabia',
    duration: '7 Days',
    role: 'UI/UX Design, Content Strategy & SEO',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Local SEO', 'Schema.org', 'WhatsApp Lead Capture'],
  },
  'sadad-qurood': {
    title: 'Sadad & Debt Collection — Loan Settlement Platform in Saudi Arabia',
    short_description: 'A Saudi platform explaining loan repayment, debt settlement, credit consolidation, and financial delinquency solutions.',
    description:
      'A financial services platform built for «Sadad & Debt Collection» in Saudi Arabia, covering early loan settlement, debt purchase, loan consolidation, new financing, mortgage financing, and delinquency resolution. The platform explains the available options clearly and helps visitors compare terms and costs before making a decision, with service and city-focused pages and educational content designed for local search.',
    category: 'Financial Platform & SEO',
    client_name: 'Sadad & Debt Collection — Saudi Arabia',
    duration: '7 Days',
    role: 'UI/UX Design, Content Strategy & SEO',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Local SEO', 'Schema.org', 'WhatsApp Lead Capture'],
  },
  'sana-clinics': {
    title: 'Sana Medical Complex — Integrated Care Under One Roof',
    short_description: 'A bilingual medical website introducing dental and dermatology clinics and making appointment booking simple.',
    description:
      'A website for Sana Medical Complex in Riyadh, designed to help visitors explore dental and dermatology care without getting lost in medical details. The experience brings clinic, specialist, service, and booking information together, with dedicated pages for general and cosmetic dentistry, dental implants, orthodontics, and dermatology. Arabic and English versions each follow the appropriate reading direction and browsing experience.',
    category: 'Healthcare Website',
    client_name: 'Sana Medical Complex — Riyadh',
    duration: 'Not specified',
    role: 'UI/UX Design & Website Development',
    technologies: ['Next.js', 'React', 'Vercel', 'Arabic & English', 'RTL & LTR', 'Responsive Design', 'Interactive UI'],
    features: [
      'Arabic and English experiences with right-to-left and left-to-right layout support',
      'Dedicated pages for general and cosmetic dentistry, dental implants, orthodontics, and dermatology',
      'Clear information about specialists, services, and appointment booking',
      'An interactive dental implant journey, with treatment components assembling visually as visitors scroll',
      'Before-and-after comparisons across implant, orthodontic, and dermatology pages',
      'Interactive guides that help visitors explore common concerns and treatment options',
      'Orthodontic treatment selection and a quick dental implant options guide',
      'Appointment and consultation forms with direct WhatsApp contact',
      'A calm, responsive design that keeps clinic information easy to browse on mobile',
    ],
    build_process:
      'We started with a simple goal: help visitors understand the clinics and know what to do next, without pressure or exaggerated medical promises. Information is organized into dedicated specialty pages, with clear explanations of treatments, visits, and booking. Built with Next.js and React and deployed on Vercel, the bilingual experience respects each language’s reading direction. Interactive before-and-after comparisons, quick selection guides, and scroll-based treatment visuals make complex information easier to follow.',
    problem:
      'Medical information can feel scattered, and visitors may not know where to start or which clinic fits their needs. Putting every specialty on one page also makes it harder to find details about treatments, specialists, and appointments.',
    solution:
      'We brought the clinics together in one digital home, with a clear page for each specialty and useful information about the medical team, treatment steps, and booking. Visual interactions make options and processes easier to understand, while the Arabic and English versions serve a wider range of visitors.',
  },
  'selune-parfum': {
    title: 'SÉLUNE — An Interactive Luxury Perfume Store',
    short_description: 'A luxury perfume store where visitors can explore each bottle, discover its notes, and check its price through an interactive experience.',
    description:
      'The SÉLUNE perfume store was designed to let visitors explore the fragrances rather than simply browse static product photos. Its hero presents the bottles along a curved arc, with the selected fragrance taking center stage. Visitors can move through the collection by dragging, using arrows, or selecting dots; the fragrance name, notes, price, and background color update together. The experience continues with sections for the collection, fragrance notes and composition, a gallery, the atelier and its production process, followed by a searchable and filterable shop, detailed product pages, favorites, a cart, and checkout.',
    category: 'E-commerce Perfume Store',
    client_name: 'SÉLUNE — Maison de Parfum',
    duration: '8 Days',
    role: 'UX Design & E-commerce Development',
    technologies: ['Next.js', 'React', 'TypeScript', 'Vercel', 'next/image', 'Responsive Design', 'Interactive UI'],
    features: [
      'A curved bottle carousel that highlights the centered fragrance while surrounding bottles appear smaller and angled',
      'Drag navigation with smooth momentum, plus a direct link to the selected fragrance page',
      'Synchronized updates to the fragrance name, notes, price, counter, and background color',
      'A curated collection with each card showing the fragrance family, notes, and price',
      'An interactive three-stage fragrance-notes section, with a distinct bottle for each stage and scroll or dot navigation',
      'A fragrance composition section showing ingredient intensity, longevity, and sillage',
      'A fragrance gallery filterable by family, plus an atelier section introducing the perfume-making process',
      'A shop with fragrance-family filters, search, and sorting, using dropdowns styled to match the site',
      'Detailed fragrance pages with size and quantity selection, notes, composition, usage guidance, reviews, and similar fragrances',
      'A product-image animation that carries the selected fragrance into the cart and updates its item count',
      'Favorites, a shopping cart, and checkout, with an order summary beside the form on larger screens and below the products on mobile',
      'A full-screen navigation menu with search, responsive layouts, and natural scrolling that remains uninterrupted at the hero',
      'Responsive image sizing and lazy loading to help the experience load quickly'
    ],
    build_process:
      'We started with the idea of letting visitors explore the fragrances for themselves. The hero was shaped into a curved arc that places the selected bottle at the center, with each fragrance distinguished by its color, cap, and label. We then arranged the sections to follow the visitor’s journey: collection, notes, composition, gallery, atelier, shop, product pages, cart, and checkout. Built with Next.js, React, and TypeScript, the store uses purposeful interactions such as drag-based bottle navigation, changing visuals as visitors explore fragrance notes, and an animation that carries a product into the cart. Motion was kept light and scrolling natural on mobile.',
    problem:
      'Showing only a fragrance photo and price does not always help visitors understand how scents differ or learn about their notes and composition before choosing. On some websites, extensive animation can also make mobile browsing feel slow or interfere with scrolling.',
    solution:
      'We made the interface itself a way to discover the fragrances: visitors can move between bottles and see each name, notes, and price update in context, then explore the notes, composition, longevity, and sillage on the product page. Lightweight motion and responsive images help keep the experience clear and smooth on both mobile and desktop.',
  },
  'naqaa-cleaning': {
    title: 'Naqaa — Cleaning Company Website in Saudi Arabia',
    short_description: 'An interactive corporate website for a Saudi cleaning company with instant price estimation and direct WhatsApp booking.',
    description:
      'A comprehensive corporate web platform built for «Naqaa», a premier cleaning services brand operating in Riyadh and major Saudi cities (home cleaning, AC deep cleaning, upholstery & rugs, and post-construction handover). The site combines serene visual clarity with smart interactive tools: an instant price & time estimator, an interactive Before & After comparison slider, a tactile "wipe with your hand" dust-clearing interaction, and seamless WhatsApp booking with pre-formatted quote details.',
    category: 'Corporate Website',
    client_name: 'Naqaa Home Services — Saudi Arabia',
    duration: '6 Days',
    role: 'UI/UX Design & Full-Stack Development',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'WhatsApp API', 'Interactive Calculators'],
    features: [
      'Interactive instant price estimator calculating costs and duration by property type and room count',
      'Interactive Before & After slider comparing cleaning precision across furniture, AC units, and surfaces',
      'Tactile interactive dust-clearing experience simulating clean surfaces upon touch or mouse swipe',
      'Streamlined quote request flow generating pre-formatted WhatsApp messages with customer and location data',
      'Dedicated service coverage section highlighting active Riyadh districts (Al Malqa, An Narjis, Al Yasmin, Hittin, Al Arid)',
      'Built-in service guarantees (pre-departure inspection, 24-hour follow-up, and fixed upfront pricing)',
      'Educational homecare guide and article hub optimized for local Saudi search discovery (SEO)',
      'Ultra-fast, mobile-first performance with earthy nature-inspired palette (#245745 and #FAF8F3)'
    ],
    build_process:
      'Designed around the specific psychology of Saudi homeowners seeking trustworthy cleaning services, solving hidden pricing fears and booking friction. Built with Next.js and Tailwind CSS for instant load times, combining tranquil olive-green and warm travertine tones with direct WhatsApp quote flows that convert visitors on first contact.',
    problem:
      'The company struggled with traditional advertising channels and lost potential customers due to unverified pricing fears and lack of a credible digital presence reflecting service quality.',
    solution:
      'Engineered an interactive, trustworthy web platform featuring visual proof tools (Before/After sliders and dust wipes), upfront cost estimation, and one-tap WhatsApp booking.',
  },
  'laqta-gallery': {
    title: 'Laqta — Occasion Websites & Digital Invitations',
    short_description: 'A warm, nostalgia-rich platform for creating interactive digital invitations and memory websites for weddings, engagements, birthdays, and life milestones.',
    description:
      'Lakta is an intimate digital platform crafted to celebrate life’s most cherished occasions (weddings, engagements, birthdays, and baby showers). It allows hosts to design luxurious, interactive invitation websites featuring real-time RSVP management, venue location maps with calendar sync, our-story timelines, interactive photo albums, and a warm digital guestbook for heartfelt wishes that remain preserved as a timeless keepsake.',
    category: 'Occasions & Invitations Platform',
    client_name: 'Occasions & Memories Venture',
    duration: '5 Days',
    role: 'UI/UX Design & Frontend Development',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'RSVP System', 'Interactive Map', 'Audio API'],
    features: [
      'Tailored interactive digital invitations for weddings, engagements, birthdays, and graduations',
      'Smart RSVP tracking system for headcount confirmations, guest notes, and WhatsApp sync',
      '«Our Story» timeline and interactive photo album sharing engagement and milestone memories',
      'Interactive venue map with direct directions and one-tap Google Calendar event integration',
      'Digital guestbook capturing family wishes, prayers, and celebratory notes forever',
      'Gentle ambient background music player setting an emotional, warm welcoming atmosphere upon arrival',
      'Custom vanity links with privacy password protection and seamless WhatsApp invitation sharing'
    ],
    build_process:
      'Crafted with the emotional conviction that an invitation is not merely a date and venue, but a feeling and a memory worth preserving. Inspired by vintage handmade paper stationery blended with modern fluid animations, Lakta was built with Next.js and Tailwind CSS for instant loading across mobile devices with an intuitive 2-second RSVP experience.',
    problem:
      'Traditional printed invitations are expensive, easily lost, and offer no reliable guest attendance tracking, while standard static image/video invites lack warmth, interaction, and emotional permanence.',
    solution:
      'Created bespoke occasion websites combining stationery elegance with digital convenience: interactive RSVP saving venue costs, live venue routing, and a cherished memory book that lives on forever.',
  },
  'sadad-muyassar': {
    title: 'Sadad Muyassar — Bank Loan Payoff & Debt Settlement in Saudi Arabia',
    short_description: 'Financial advisory platform and loan settlement portal in Saudi Arabia with trusted branding, lead capture, and advanced local SEO.',
    description:
      'A comprehensive financial solutions platform built for «Sadad Muyassar» (sadad-muyassar.com), specializing in bank loan payoff, credit card debt settlements, new funding acquisition, loan restructuring, and financial advisory across Saudi Arabia (Makkah, Jeddah, Riyadh, and neighboring regions). The project centered on establishing a trustworthy visual identity, crafting an authoritative financial knowledge base, and implementing an aggressive local and technical SEO strategy to rank on competitive high-intent keywords.',
    category: 'Financial Platform & SEO',
    client_name: 'Sadad Muyassar Financial Solutions — Saudi Arabia',
    duration: '7 Days',
    role: 'Full Brand & UI Design, Copywriting & Advanced SEO',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Advanced SEO & Schema.org', 'Lead Capture'],
    features: [
      'Comprehensive service architecture covering bank loan payoffs, credit card settlements, and debt rescheduling',
      'Advanced Local SEO strategy with dedicated landing pages for major Saudi cities (Makkah, Jeddah, Riyadh)',
      'Interactive financial planning checklist and step-by-step audit guide before committing to loan solutions',
      'Rich educational hub addressing SIMAH credit reports, payment defaults, and service suspension avoidance',
      'High-conversion UX design with direct WhatsApp consultation CTAs and frictionless contact channels',
      'Strict client privacy protocols and upfront financial transparency outlining terms before engagement',
      'Ultra-fast performance scoring high on Core Web Vitals with complete mobile responsiveness'
    ],
    build_process:
      'Engineered to be the foremost trusted destination for individuals and business owners seeking loan repayment solutions in Saudi Arabia. We initiated an in-depth keyword and intent analysis for high-volume searches in Makkah, Jeddah, and Riyadh, structuring topical authority clusters and city-specific landing pages. Developed with Next.js and Tailwind CSS for instant load speeds, paired with empathetic, reassuring financial copy that builds immediate credibility and drives qualified inquiries.',
    problem:
      'The Saudi debt settlement market is heavily crowded with low-trust providers and poor content, making it difficult for legitimate services to rank organically and build user confidence.',
    solution:
      'Built a transparent, credible digital platform combining reassuring aesthetics, clear financial guides, and structured local SEO that propelled the site to top search rankings and drove daily advisory requests.',
  },
  'financial-services': {
    title: 'Sadad Muyassar — Bank Loan Payoff & Debt Settlement in Saudi Arabia',
    short_description: 'Financial advisory platform and loan settlement portal in Saudi Arabia with trusted branding, lead capture, and advanced local SEO.',
    description:
      'A comprehensive financial solutions platform built for «Sadad Muyassar» (sadad-muyassar.com), specializing in bank loan payoff, credit card debt settlements, new funding acquisition, loan restructuring, and financial advisory across Saudi Arabia (Makkah, Jeddah, Riyadh, and neighboring regions). The project centered on establishing a trustworthy visual identity, crafting an authoritative financial knowledge base, and implementing an aggressive local and technical SEO strategy to rank on competitive high-intent keywords.',
    category: 'Financial Platform & SEO',
    client_name: 'Sadad Muyassar Financial Solutions — Saudi Arabia',
    duration: '7 Days',
    role: 'Full Brand & UI Design, Copywriting & Advanced SEO',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Advanced SEO & Schema.org', 'Lead Capture'],
    features: [
      'Comprehensive service architecture covering bank loan payoffs, credit card settlements, and debt rescheduling',
      'Advanced Local SEO strategy with dedicated landing pages for major Saudi cities (Makkah, Jeddah, Riyadh)',
      'Interactive financial planning checklist and step-by-step audit guide before committing to loan solutions',
      'Rich educational hub addressing SIMAH credit reports, payment defaults, and service suspension avoidance',
      'High-conversion UX design with direct WhatsApp consultation CTAs and frictionless contact channels',
      'Strict client privacy protocols and upfront financial transparency outlining terms before engagement',
      'Ultra-fast performance scoring high on Core Web Vitals with complete mobile responsiveness'
    ],
    build_process:
      'Engineered to be the foremost trusted destination for individuals and business owners seeking loan repayment solutions in Saudi Arabia. We initiated an in-depth keyword and intent analysis for high-volume searches in Makkah, Jeddah, and Riyadh, structuring topical authority clusters and city-specific landing pages. Developed with Next.js and Tailwind CSS for instant load speeds, paired with empathetic, reassuring financial copy that builds immediate credibility and drives qualified inquiries.',
    problem:
      'The Saudi debt settlement market is heavily crowded with low-trust providers and poor content, making it difficult for legitimate services to rank organically and build user confidence.',
    solution:
      'Built a transparent, credible digital platform combining reassuring aesthetics, clear financial guides, and structured local SEO that propelled the site to top search rankings and drove daily advisory requests.',
  },
};

const SERVICE_EN: Record<string, Partial<Service>> = {
  'bbbbbbbb-bbbb-4bbb-8bbb-000000000005': {
    title: 'Motion Graphics for Reels',
    short_description: 'Short videos that capture attention and communicate your message',
    description:
      'We design and produce short motion graphics for Reels, ads, and social platforms, using clear visual storytelling to make every message easier to understand and more impactful from the first few seconds.',
    features: [
      'Script and concise visual concept',
      'Graphic design and motion direction',
      'Mobile-first Reels formatting',
      'Text, graphics, and soundtrack',
      'Platform-ready variations',
    ],
    target_audience: 'Businesses, brands, creators, and advertising campaigns',
  },
  'bbbbbbbb-bbbb-4bbb-8bbb-000000000006': {
    title: 'Custom Web Solutions & Dashboards',
    short_description: 'Web systems and websites built around the way you work',
    description:
      'We build custom web solutions around your workflow, including booking sites, management dashboards, data systems, and connected web experiences that reduce manual work and organize operations.',
    features: [
      'Project requirements analysis',
      'Easy-to-use management dashboards',
      'Custom forms and booking flows',
      'External system and API integrations',
      'Responsive design and expandable permissions',
    ],
    target_audience: 'Businesses that need a custom web system rather than a standard store',
  },
  '1': {
    title: 'Corporate Showcase Websites',
    short_description: 'A website that presents your business and brings real inquiries',
    description:
      'We build a sharp digital presence reflecting your company identity, highlighting your services and past work to earn client trust.',
    features: [
      'Fully responsive across all devices',
      'Ultra-fast page load performance',
      'Easy content management dashboard',
      'Search engine optimization (SEO) ready',
    ],
    target_audience: 'Startups and small-to-medium businesses',
  },
  '2': {
    title: 'High-Converting Landing Pages',
    short_description: 'Fast, persuasive pages built for your ad campaigns',
    description:
      'Focused campaign landing pages engineered to turn paid ad clicks into qualified leads and direct WhatsApp or form inquiries.',
    features: [
      'Conversion-centered layout & copy',
      'Instant loading speed',
      'Smart lead-capture forms',
      'Ready for Google & Meta ad campaigns',
    ],
    target_audience: 'Ad campaigns & new product launches',
  },
  '3': {
    title: 'Simple Online Stores',
    short_description: 'Product catalog with direct WhatsApp ordering',
    description:
      'A lightweight, easy-to-manage online storefront to showcase products and receive orders directly on WhatsApp without checkout friction.',
    features: [
      'Organized product catalog & categories',
      'Direct one-tap WhatsApp order button',
      'Effortless product updates',
      'Zero commission fees on sales',
    ],
    target_audience: 'Boutique shops & independent brands',
  },
  '4': {
    title: 'Monthly Care & Updates',
    short_description: 'Ongoing content updates, optimization & maintenance',
    description:
      'Continuous care for your website every month — updating content, monitoring speed and security, and keeping everything running smoothly.',
    features: [
      'Regular content & section updates',
      'Speed & security health checks',
      'Scheduled backups',
      'Priority technical support',
    ],
    target_audience: 'Businesses wanting continuous peace of mind',
  },
};

const FAQ_EN: Record<string, Partial<Faq>> = {
  '1': {
    question: 'How fast do you deliver?',
    answer: 'Usually within 5 to 7 days depending on project scope.',
  },
  '2': {
    question: 'Do you work with clients outside Egypt?',
    answer: 'Yes — 100% online with clients in the Gulf and worldwide under clear agreements.',
  },
  '3': {
    question: 'Do you offer monthly management?',
    answer: 'Yes, an optional monthly plan covering content updates and technical maintenance.',
  },
};

export function localizeProject(project: Project, lang: Language): Project {
  if (lang === 'ar') return project;
  const tr =
    PROJECT_EN[project.slug] ||
    (project.slug === 'sadad-muyassar' ? PROJECT_EN['financial-services'] : undefined) ||
    (project.slug === 'financial-services' ? PROJECT_EN['sadad-muyassar'] : undefined) ||
    (project.slug === 'lakta-gallery' ? PROJECT_EN['laqta-gallery'] : undefined) ||
    (project.slug === 'laqta-gallery' ? PROJECT_EN['lakta-gallery'] : undefined);
  if (!tr) return project;
  return { ...project, ...tr };
}

const SERVICE_TITLE_TO_KEY: Record<string, string> = {
  'مواقع تعريفية للشركات': '1',
  'صفحات هبوط للحملات': '2',
  'متاجر إلكترونية': '3',
  'إدارة وتحديث شهري': '4',
  'bbbbbbbb-bbbb-4bbb-8bbb-000000000001': '1',
  'bbbbbbbb-bbbb-4bbb-8bbb-000000000002': '2',
  'bbbbbbbb-bbbb-4bbb-8bbb-000000000003': '3',
  'bbbbbbbb-bbbb-4bbb-8bbb-000000000004': '4',
};

export function localizeService(service: Service, lang: Language): Service {
  if (lang === 'ar') return service;
  const mappedKey = SERVICE_TITLE_TO_KEY[service.id] || SERVICE_TITLE_TO_KEY[service.title.trim()] || service.id;
  const tr = SERVICE_EN[mappedKey];
  if (!tr) return service;
  return { ...service, ...tr };
}

export function localizeFaq(faq: Faq, lang: Language): Faq {
  if (lang === 'ar') return faq;
  const tr = FAQ_EN[faq.id];
  if (!tr) return faq;
  return { ...faq, ...tr };
}

export function localizeSettings(settings: SiteSettings, lang: Language): SiteSettings {
  if (lang === 'ar') return settings;
  return {
    ...settings,
    site_name: 'Abdullah Helmy',
    tagline: 'Web Designer & Developer',
    availability_badge: 'Available for new projects',
    hero_subtitle:
      'Corporate websites, high-converting landing pages, and simple stores built with modern web tools and AI workflows so I can deliver faster.',
    stats_support: 'Ongoing Support',
    footer_bio:
      'Independent developer from Egypt working with clients in Egypt, the Gulf, and worldwide — focused on websites that bring real results, not just looks.',
  };
}
