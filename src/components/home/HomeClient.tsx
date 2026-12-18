'use client';

import React, { useEffect, useRef } from 'react';
import { Hero } from './Hero';
import { Stats } from './Stats';
import { FeaturedProjects } from './FeaturedProjects';
import { ServicesSection } from './ServicesSection';
import { WhyWorkWithMe } from './WhyWorkWithMe';
import { WorkProcess } from './WorkProcess';
import { FaqSection } from './FaqSection';
import { SkillsSection } from './SkillsSection';
import { CodeStorySection } from './CodeStorySection';
import { initialFaqs, initialSettings } from '@/lib/supabase';
import { Project, Service, Faq, SiteSettings } from '@/types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface HomeClientProps {
  projects: Project[];
  services: Service[];
}

export const HomeClient: React.FC<HomeClientProps> = ({ projects, services }) => {
  const faqs: Faq[] = initialFaqs;
  const settings: SiteSettings = initialSettings;
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const sections = pageRef.current?.querySelectorAll<HTMLElement>('section:not(:first-child)');
      sections?.forEach((section) => {
        gsap.fromTo(
          section,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true
            }
          }
        );

        section.querySelectorAll<HTMLElement>('.paper-card').forEach((card) => {
          gsap.fromTo(
            card,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                once: true
              }
            }
          );
        });
      });

      const strokes = gsap.utils.toArray<SVGGeometryElement>('.draw-stroke');
      strokes.forEach((stroke) => {
        if (typeof stroke.getTotalLength === 'function') {
          const triggerEl = stroke.closest('svg') || stroke;
          if (stroke.getAttribute('stroke-dasharray')) {
            gsap.fromTo(
              stroke,
              { opacity: 0 },
              {
                opacity: 1,
                duration: 0.7,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: triggerEl,
                  start: 'top 92%',
                  once: true
                }
              }
            );
            return;
          }
          const len = stroke.getTotalLength();
          gsap.fromTo(
            stroke,
            { strokeDasharray: len, strokeDashoffset: len },
            {
              strokeDashoffset: 0,
              duration: 0.9,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: triggerEl,
                start: 'top 92%',
                once: true
              }
            }
          );
        }
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="relative">
      <Hero settings={settings} />
      <Stats settings={settings} />
      <SkillsSection />
      <FeaturedProjects
        projects={projects}
      />
      <ServicesSection
        services={services}
      />
      <WhyWorkWithMe />
      <WorkProcess />
      <CodeStorySection />
      <FaqSection faqs={faqs} />
    </div>
  );
};
