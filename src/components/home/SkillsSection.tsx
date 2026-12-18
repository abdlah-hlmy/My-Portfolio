'use client';

import React from 'react';
import { Bot, Code2, Database, Languages, Workflow } from 'lucide-react';
import { HandDrawnDivider, HandDrawnSectionUnderline, HandDrawnStar } from '../ui/HandDrawn';
import { useLanguage } from '@/lib/i18n';

export const SkillsSection: React.FC = () => {
  const { isEn } = useLanguage();

  const groups = isEn
    ? [
      {
        title: 'Frontend & UI',
        icon: Code2,
        skills: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML & CSS', 'Tailwind CSS', 'Responsive design'],
      },
      {
        title: 'Data & integrations',
        icon: Database,
        skills: ['Supabase', 'PostgreSQL', 'REST APIs', 'Authentication', 'Database workflows'],
      },
      {
        title: 'Tools & workflow',
        icon: Workflow,
        skills: ['GSAP', 'Git & GitHub', 'SEO basics', 'Web performance', 'Deployment'],
      },
    ]
    : [
      {
        title: 'الـ Frontend وتطوير الواجهات',
        icon: Code2,
        skills: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML وCSS', 'Tailwind CSS', 'Responsive UI'],
      },
      {
        title: 'البيانات والـ Backend',
        icon: Database,
        skills: ['Supabase', 'PostgreSQL', 'REST APIs', 'Authentication', 'Database Management'],
      },
      {
        title: 'الأدوات وطريقة الشغل',
        icon: Workflow,
        skills: ['GSAP', 'Git وGitHub', 'SEO', 'Performance', 'Deployment'],
      },
    ];

  return (
    <section aria-labelledby="skills-heading" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 relative z-10">
      <HandDrawnDivider className="w-full h-3.5 text-[#4AB8D5]/75 mb-10" />

      <div className="flex flex-col items-start mb-9">
        <div className="flex items-center gap-2.5">
          <HandDrawnStar className="w-6 h-6 text-[#35B5DC]" />
          <h2 id="skills-heading" className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">
            {isEn ? 'What I work with' : 'مهاراتي والأدوات اللي بشتغل بيها'}
          </h2>
        </div>
        <HandDrawnSectionUnderline className="w-48 h-2.5 text-[#4AB8D5] mt-0.5 ms-7" />
        <p className="mt-3 ms-7 max-w-2xl text-sm sm:text-base text-[#687785] leading-relaxed">
          {isEn
            ? 'A growing toolkit for building useful, polished websites — and I keep learning with every project.'
            : 'دي أهم الأدوات اللي بستخدمها عشان أعمل مواقع عملية وسريعة وسهلة الاستخدام، وبطوّر معرفتي بيها مع كل مشروع.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {groups.map((group) => {
          const Icon = group.icon;
          return (
            <article key={group.title} className="paper-card p-5 sm:p-6 text-start">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-9 h-9 rounded-xl bg-[#35B5DC]/10 text-[#249EC4] flex items-center justify-center">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <h3 className="font-bold text-[#173B5D]">{group.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-[#D8E0E3] bg-white/70 px-3 py-1.5 text-xs sm:text-[13px] font-medium text-[#526777]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <article className="paper-card p-5 flex items-start gap-3.5 text-start">
          <span className="w-10 h-10 rounded-xl bg-[#35B5DC]/10 text-[#249EC4] flex items-center justify-center shrink-0">
            <Languages size={20} strokeWidth={1.8} />
          </span>
          <div>
            <h3 className="font-bold text-[#173B5D]">
              {isEn ? 'English (B1)' : 'الإنجليزي (B1)'}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#687785]">
              {isEn
                ? 'I read technical documentation, understand project requirements, and communicate clearly. Still improving it.'
                : 'بقرا الـ documentation وبفهم المطلوب في المشروع، وبتواصل بشكل واضح. ولسه بحسّن فيه.'}
            </p>
          </div>
        </article>

        <article className="paper-card p-5 flex items-start gap-3.5 text-start">
          <span className="w-10 h-10 rounded-xl bg-[#35B5DC]/10 text-[#249EC4] flex items-center justify-center shrink-0">
            <Bot size={20} strokeWidth={1.8} />
          </span>
          <div>
            <h3 className="font-bold text-[#173B5D]">
              {isEn ? 'Working with AI agents' : 'الشغل مع AI Agents'}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#687785]">
              {isEn
                ? 'I can guide focused tasks, review the results, and stay responsible for the final work.'
                : 'بعرف أحدد لهم المهام بوضوح، وأراجع الـ output، وأتأكد إن النتيجة النهائية بالمستوى المطلوب.'}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};
