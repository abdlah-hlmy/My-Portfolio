'use client';

import React from 'react';
import { Braces, Sparkles } from 'lucide-react';
import { HandDrawnDivider, HandDrawnSectionUnderline, HandDrawnStar } from '../ui/HandDrawn';
import { useLanguage } from '@/lib/i18n';

interface CodeLineProps {
  number: number;
  children: React.ReactNode;
}

const CodeLine: React.FC<CodeLineProps> = ({ number, children }) => (
  <div dir="ltr" className="flex min-h-8 gap-4 text-left text-[12px] sm:text-sm leading-8">
    <span aria-hidden="true" className="w-5 shrink-0 select-none text-right text-[#7890A4]">
      {number}
    </span>
    <span dir="ltr" className="min-w-0 whitespace-pre-wrap break-words text-left">{children}</span>
  </div>
);

export const CodeStorySection: React.FC = () => {
  const { isEn } = useLanguage();

  return (
    <section aria-labelledby="code-story-heading" className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 relative z-10">
      <HandDrawnDivider className="w-full h-3.5 text-[#4AB8D5]/75 mb-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-5 text-start">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2.5">
              <HandDrawnStar className="w-6 h-6 text-[#35B5DC]" />
              <h2 id="code-story-heading" className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">
                {isEn ? 'A little about my approach' : 'إزاي بحوّل الفكرة لشغل؟'}
              </h2>
            </div>
            <HandDrawnSectionUnderline className="w-44 h-2.5 text-[#4AB8D5] mt-0.5 ms-7" />
          </div>

          <p className="mt-5 text-base sm:text-lg font-bold text-[#173B5D] leading-relaxed">
            {isEn
              ? 'Good work starts with understanding the idea — then giving every detail a little care.'
              : 'كل شغل ناجح بيبدأ بفهم الفكرة والهدف منها، وبعدها بنهتم بالتفاصيل.'}
          </p>
          <p className="mt-3 text-sm sm:text-base text-[#687785] leading-relaxed">
            {isEn
              ? 'I plan before I build, use modern tools thoughtfully, and review the result with real people in mind. AI agents can help along the way, but the care and final decisions stay mine.'
              : 'قبل ما أكتب كود، بفهم احتياج المشروع وبختار الـ tools المناسبة. بعد التنفيذ، براجع التجربة من وجهة نظر المستخدم. بستفيد من AI Agents لتسريع بعض المهام، وبراجع شغلهم بنفسي؛ جودة الشغل والقرار الأخير مسؤوليتي.'}
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D8E0E3] bg-white/70 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#526777]">
            <Sparkles size={16} className="text-[#249EC4]" />
            <span>{isEn ? 'Always learning, always improving' : 'كل مشروع فرصة أتعلم حاجة جديدة وأطوّر شغلي'}</span>
          </div>
        </div>

        <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#214664] bg-[#102A42] shadow-[0_16px_40px_rgba(23,59,93,0.14)]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#173B5D] px-4 py-3">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F28B82]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F6C768]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#81C995]" />
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#D3E1EA]" dir="ltr">
              <Braces size={14} className="text-[#73D6E8]" />
              <span>my-approach.ts</span>
            </div>
            <span className="w-10" aria-hidden="true" />
          </div>

          <pre
            dir="ltr"
            aria-label={
              isEn
                ? 'Code-style note about building a useful website'
                : 'ملخص على شكل كود لطريقة شغلي في المشاريع'
            }
            className="overflow-x-auto px-3 py-5 sm:px-5 sm:py-6 font-mono text-start text-[#E6F0F5]"
          >
            <code>
              <CodeLine number={1}>
                <span className="text-[#C792EA]">const</span> <span className="text-[#82AAFF]">project</span> <span className="text-[#E6F0F5]">= {'{'}</span>
              </CodeLine>
              <CodeLine number={2}>
                {'  '}<span className="text-[#F6C177]">goal</span>: <span className="text-[#C3E88D]">&quot;<bdi dir="auto">{isEn ? 'a clear, useful website' : 'موقع واضح ويخدم هدفه'}</bdi>&quot;</span>,
              </CodeLine>
              <CodeLine number={3}>
                {'  '}<span className="text-[#F6C177]">stack</span>: <span className="text-[#E6F0F5]">[</span><span className="text-[#C3E88D]">&quot;React&quot;</span>, <span className="text-[#C3E88D]">&quot;Next.js&quot;</span>, <span className="text-[#C3E88D]">&quot;Supabase&quot;</span><span className="text-[#E6F0F5]">]</span>,
              </CodeLine>
              <CodeLine number={4}>
                {'  '}<span className="text-[#F6C177]">workflow</span>: <span className="text-[#C3E88D]">&quot;<bdi dir="auto">{isEn ? 'plan → build → polish' : 'تخطيط ← تنفيذ ← مراجعة'}</bdi>&quot;</span>,
              </CodeLine>
              <CodeLine number={5}>
                {'  '}<span className="text-[#F6C177]">aiAgents</span>: <span className="text-[#C3E88D]">&quot;<bdi dir="auto">{isEn ? 'helpful teammates, guided by me' : 'AI Agents بوجّههم وبراجع شغلهم'}</bdi>&quot;</span>,
              </CodeLine>
              <CodeLine number={6}>
                {'  '}<span className="text-[#F6C177]">result</span>: <span className="text-[#C3E88D]">&quot;<bdi dir="auto">{isEn ? 'a smooth experience on every screen' : 'تجربة سهلة على كل الشاشات'}</bdi>&quot;</span>,
              </CodeLine>
              <CodeLine number={7}>
                <span className="text-[#E6F0F5]">{'};'}</span>
              </CodeLine>
              <CodeLine number={8}>
                <span className="text-[#C792EA]">export default</span> <span className="text-[#82AAFF]">project</span>;
              </CodeLine>
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
};
