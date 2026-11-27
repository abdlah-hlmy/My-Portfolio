'use client';

import React, { useEffect, useRef, useState } from 'react';
import { LayoutGrid, Calendar, Heart, Clock } from 'lucide-react';
import { SiteSettings } from '../../types';
import { localizeSettings, useLanguage } from '@/lib/i18n';

interface StatsProps {
  settings?: SiteSettings;
}

function parseNumberWithAffixes(val: string) {
  const match = val.match(/^([^\d]*)(\d+)([^\d]*)$/);
  if (!match) return null;
  return {
    prefix: match[1] || '',
    target: parseInt(match[2], 10),
    suffix: match[3] || '',
  };
}

interface AnimatedStatNumberProps {
  rawVal: string;
  isTextNumber?: boolean;
  isVisible: boolean;
  hoverTrigger: number;
}

const AnimatedStatNumber: React.FC<AnimatedStatNumberProps> = ({
  rawVal,
  isTextNumber,
  isVisible,
  hoverTrigger,
}) => {
  const parsed = parseNumberWithAffixes(rawVal);
  const [currentNum, setCurrentNum] = useState<number>(0);
  const [hasLoaded, setHasLoaded] = useState<boolean>(false);

  useEffect(() => {
    if (!isVisible) return;

    if (!parsed) {
      setHasLoaded(true);
      return;
    }

    setHasLoaded(true);
    let startTimestamp: number | null = null;
    const duration = 1400; // 1.4s smooth counting duration
    const target = parsed.target;

    let frameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic: fast snappy start, gentle deceleration at the end
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * easeOut);
      setCurrentNum(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [isVisible, rawVal, parsed?.target, hoverTrigger]);

  if (isTextNumber || !parsed) {
    return (
      <span
        className={`transition-all duration-700 ease-out inline-block ${
          hasLoaded ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-1'
        }`}
      >
        {rawVal}
      </span>
    );
  }

  return (
    <span className="tabular-nums inline-block tracking-tight" aria-label={rawVal}>
      <span>{parsed.prefix}</span>
      <span>{currentNum}</span>
      <span>{parsed.suffix}</span>
    </span>
  );
};

export const Stats: React.FC<StatsProps> = ({ settings }) => {
  const { lang, isEn } = useLanguage();
  const localized = settings ? localizeSettings(settings, lang) : undefined;
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoverTriggers, setHoverTriggers] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    // Safety fallback: if viewport is already at top, start after 150ms
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 250);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const handleCardHover = (idx: number) => {
    setHoverTriggers((prev) => {
      const copy = [...prev];
      copy[idx] = (copy[idx] || 0) + 1;
      return copy;
    });
  };

  const statsList = [
    {
      number: localized?.stats_sectors || '4',
      label: isEn ? 'Different Industries' : 'قطاعات مختلفة',
      icon: LayoutGrid,
      isTextNumber: false,
    },
    {
      number: localized?.stats_projects || '+10',
      label: isEn ? 'Live Websites' : 'مواقع منشورة',
      icon: Calendar,
      isTextNumber: false,
    },
    {
      number: localized?.stats_support || (isEn ? 'Ongoing Support' : 'دعم ومتابعة'),
      label: isEn ? 'Monthly Care' : 'شهرية',
      icon: Heart,
      isTextNumber: true,
    },
    {
      number: localized?.stats_delivery || '7',
      label: isEn ? 'Days Avg. Delivery' : 'أيام متوسط التسليم',
      icon: Clock,
      isTextNumber: false,
    },
  ];

  return (
    <section ref={sectionRef} className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-12">
      <div className="grid grid-cols-2 gap-4 sm:gap-5">
        {statsList.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              onMouseEnter={() => handleCardHover(idx)}
              className="paper-card px-5 py-5 sm:px-8 sm:py-6 flex items-center justify-between gap-3 relative cursor-default group"
            >
              <div className="flex-1 flex flex-col items-center text-center">
                <span
                  className={`${
                    stat.isTextNumber ? 'text-lg sm:text-xl' : 'text-2xl sm:text-[28px]'
                  } font-extrabold text-[#173B5D] group-hover:text-[#35B5DC] transition-colors leading-tight tabular-nums`}
                >
                  <AnimatedStatNumber
                    rawVal={stat.number}
                    isTextNumber={stat.isTextNumber}
                    isVisible={isVisible}
                    hoverTrigger={hoverTriggers[idx] || 0}
                  />
                </span>
                <span className="text-[#687785] text-xs sm:text-[13px] font-medium mt-1">
                  {stat.label}
                </span>
              </div>

              <div className="text-[#35B5DC] shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                <Icon size={22} strokeWidth={1.75} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
