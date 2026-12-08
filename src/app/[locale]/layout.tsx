import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import '../globals.css';
import { routing } from '@/i18n/routing';
import { fontVariables } from '@/lib/fonts';
import { LanguageProvider, type Language } from '@/lib/i18n';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.APP_URL ||
  'https://abdullah-helmy.vercel.app/';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEnglish = locale === 'en';

  return {
    metadataBase: new URL(siteUrl),
    icons: {
      icon: '/favicon.png',
    },
    title: {
      default: isEnglish
        ? 'Abdullah Helmy | Web Designer & Developer'
        : 'عبدالله حلمي | مطور ومصمم مواقع ويب',
      template: isEnglish ? '%s | Abdullah Helmy' : '%s | عبدالله حلمي',
    },
    description: isEnglish
      ? 'Corporate websites, high-converting landing pages, and online stores built with modern web tools for clients in Egypt, the Gulf, and worldwide.'
      : 'مواقع تعريفية للشركات، صفحات هبوط إعلانية، ومتاجر إلكترونية بأحدث أدوات الويب لعملاء مصر والخليج وكل الدول.',
    openGraph: {
      type: 'website',
      locale: isEnglish ? 'en_US' : 'ar_EG',
      siteName: isEnglish ? 'Abdullah Helmy' : 'عبدالله حلمي',
      title: isEnglish
        ? 'Abdullah Helmy | Web Designer & Developer'
        : 'عبدالله حلمي | مطور ومصمم مواقع ويب',
      description: isEnglish
        ? 'I build websites for real businesses — corporate websites, landing pages, and online stores with fast delivery and high quality.'
        : 'بعمل مواقع للناس اللي عندها شغل حقيقي — مواقع تعريفية وصفحات هبوط ومتاجر إلكترونية بتسليم سريع وجودة عالية.',
      images: ['/og-image.png'],
    },
    robots: {
      index: true,
      follow: true,
    },
    twitter: {
      card: 'summary_large_image',
      title: isEnglish
        ? 'Abdullah Helmy | Web Designer & Developer'
        : 'عبدالله حلمي | مطور ومصمم مواقع ويب',
      description: isEnglish
        ? 'Corporate websites, high-converting landing pages, and online stores built with modern web tools for clients in Egypt, the Gulf, and worldwide.'
        : 'مواقع تعريفية للشركات، صفحات هبوط إعلانية، ومتاجر إلكترونية بأحدث أدوات الويب لعملاء مصر والخليج وكل الدول.',
      images: ['/og-image.png'],
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const dir = locale === 'en' ? 'ltr' : 'rtl';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: locale === 'en' ? 'Abdullah Helmy' : 'عبدالله حلمي',
    alternateName: locale === 'en' ? 'عبدالله حلمي' : 'Abdullah Helmy',
    jobTitle: 'Web Designer & Developer',
    url: siteUrl,
    email: 'mailto:abdlahhlmy2@gmail.com',
    telephone: '+201559189500',
    image: `${siteUrl}/og-image.png`,
    sameAs: [
      'https://github.com/abdlah-hlmy',
      'https://www.linkedin.com/in/abdullah-helmy-640324256',
    ],
    areaServed: ['EG', 'SA', 'AE', 'KW', 'QA', 'OM', 'BH', 'Worldwide'],
    knowsAbout: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Web Design',
      'Landing Pages',
      'Corporate Websites',
    ],
  };

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning className={fontVariables}>
      <body className="font-[family-name:var(--font-tajawal)] antialiased bg-[#F7F6F0] text-[#173B5D]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <LanguageProvider initialLang={locale as Language}>{children}</LanguageProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
