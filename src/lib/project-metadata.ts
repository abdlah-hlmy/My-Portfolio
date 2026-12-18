import type { Project } from '@/types';

type ProjectMetadata = Pick<Project, 'title' | 'short_description'>;

const englishProjectMetadata: Record<string, ProjectMetadata> = {
  'masar-alsadad': {
    title: 'Masar Al Sadad — Loan and Debt Settlement Platform in Saudi Arabia',
    short_description:
      'A Saudi platform helping visitors understand loan repayment, debt settlement, credit delinquency, and enforcement files.',
  },
  'sadad-qurood': {
    title: 'Sadad & Debt Collection — Loan Settlement Platform in Saudi Arabia',
    short_description:
      'A Saudi platform explaining loan repayment, debt settlement, credit consolidation, and financial delinquency solutions.',
  },
  'sana-clinics': {
    title: 'Sana Medical Complex — Integrated Care Under One Roof',
    short_description:
      'A bilingual medical website introducing dental and dermatology clinics and making appointment booking simple.',
  },
  'selune-parfum': {
    title: 'SÉLUNE — An Interactive Luxury Perfume Store',
    short_description:
      'A luxury perfume store where visitors can explore each bottle, discover its notes, and check its price through an interactive experience.',
  },
  'naqaa-cleaning': {
    title: 'Naqaa — Cleaning Company Website in Saudi Arabia',
    short_description:
      'An interactive corporate website for a Saudi cleaning company with instant price estimation and direct WhatsApp booking.',
  },
  'laqta-gallery': {
    title: 'Laqta — Occasion Websites & Digital Invitations',
    short_description:
      'A warm, nostalgia-rich platform for creating interactive digital invitations and memory websites for weddings, engagements, birthdays, and life milestones.',
  },
  'sadad-muyassar': {
    title: 'Sadad Muyassar — Bank Loan Payoff & Debt Settlement in Saudi Arabia',
    short_description:
      'Financial advisory platform and loan settlement portal in Saudi Arabia with trusted branding, lead capture, and advanced local SEO.',
  },
};

export function getProjectMetadata(project: Project, locale: 'ar' | 'en'): ProjectMetadata {
  if (locale === 'ar') {
    return {
      title: project.title,
      short_description: project.short_description,
    };
  }

  const key =
    project.slug === 'financial-services'
      ? 'sadad-muyassar'
      : project.slug === 'lakta-gallery'
        ? 'laqta-gallery'
        : project.slug;
  return englishProjectMetadata[key] || {
    title: project.title,
    short_description: project.short_description,
  };
}
