'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Hero } from './Hero';
import { Stats } from './Stats';
import { FeaturedProjects } from './FeaturedProjects';
import { ServicesSection } from './ServicesSection';
import { WhyWorkWithMe } from './WhyWorkWithMe';
import { WorkProcess } from './WorkProcess';
import { FaqSection } from './FaqSection';
import { SkillsSection } from './SkillsSection';
import { CodeStorySection } from './CodeStorySection';
import { api, initialFaqs, initialSettings } from '@/lib/supabase';
import { Project, Service, Faq, SiteSettings } from '@/types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const HomeClient: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [loadingServices, setLoadingServices] = useState(true);
  const [projectsError, setProjectsError] = useState('');
  const [servicesError, setServicesError] = useState('');
  const [faqs, setFaqs] = useState<Faq[]>(initialFaqs);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const pageRef = useRef<HTMLDivElement>(null);

  const loadData = useCallback(async () => {
    setLoadingProjects(true);
    setLoadingServices(true);
    setProjectsError('');
    setServicesError('');

    try {
      const [projectsRes, servicesRes, faqsData, settingsData] = await Promise.allSettled([
        api.getProjects({ publishedOnly: true }),
        api.getServices({ publishedOnly: true }),
        api.getFaqs(),
        api.getSettings()
      ]);

      if (projectsRes.status === 'fulfilled') {
        setProjects(projectsRes.value);
      } else {
        const msg =
          projectsRes.reason instanceof Error
            ? projectsRes.reason.message
            : 'تعذر تحميل المشاريع من Supabase';
        console.warn('Supabase projects notice:', msg);
        setProjectsError(msg);
      }
      setLoadingProjects(false);

      if (servicesRes.status === 'fulfilled') {
        setServices(servicesRes.value);
      } else {
        const msg =
          servicesRes.reason instanceof Error
            ? servicesRes.reason.message
            : 'تعذر تحميل الخدمات من Supabase';
        console.warn('Supabase services notice:', msg);
        setServicesError(msg);
      }
      setLoadingServices(false);

      if (faqsData.status === 'fulfilled') setFaqs(faqsData.value);
      if (settingsData.status === 'fulfilled') setSettings(settingsData.value);
    } catch (err) {
      console.warn(err);
      setLoadingProjects(false);
      setLoadingServices(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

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
        loading={loadingProjects}
        error={projectsError}
        onRetry={loadData}
      />
      <ServicesSection
        services={services}
        loading={loadingServices}
        error={servicesError}
        onRetry={loadData}
      />
      <WhyWorkWithMe />
      <WorkProcess />
      <CodeStorySection />
      <FaqSection faqs={faqs} />
    </div>
  );
};
