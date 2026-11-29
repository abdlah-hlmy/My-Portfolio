import type { Metadata } from 'next';
import { Tajawal, Alexandria, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n';

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-tajawal',
  display: 'swap',
});

const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-alexandria',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.APP_URL ||
  'https://abdullah-helmy.vercel.app/';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: '/favicon.png',
  },
  title: {
    default: 'عبدالله حلمي | مطور ومصمم مواقع ويب',
    template: '%s | عبدالله حلمي',
  },
  description:
    'مواقع تعريفية للشركات، صفحات هبوط إعلانية، ومتاجر إلكترونية بأحدث أدوات الويب لعملاء مصر والخليج وكل الدول.',
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    siteName: 'عبدالله حلمي',
    title: 'عبدالله حلمي | مطور ومصمم مواقع ويب',
    description:
      'بعمل مواقع للناس اللي عندها شغل حقيقي — مواقع تعريفية وصفحات هبوط ومتاجر إلكترونية بتسليم سريع وجودة عالية.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'عبدالله حلمي | مطور ومصمم مواقع ويب',
    description:
      'مواقع تعريفية وصفحات هبوط ومتاجر إلكترونية بأحدث أدوات الويب لعملاء مصر والخليج وكل الدول.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'عبدالله حلمي',
    alternateName: 'Abdullah Helmy',
    jobTitle: 'Web Designer & Developer',
    url: siteUrl,
    email: 'mailto:abdlahhlmy2@gmail.com',
    telephone: '+201559189500',
    image: `${siteUrl}/og-image.png`,
    sameAs: [
      'https://github.com/abdlah-hlmy',
      'https://www.linkedin.com/in/abdlah-hlmy-640324256/',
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
    <html
      lang="ar"
      dir="rtl"
      className={`${tajawal.variable} ${alexandria.variable} ${plusJakartaSans.variable}`}
    >
      <body className="font-[family-name:var(--font-tajawal)] antialiased bg-[#F7F6F0] text-[#173B5D]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
