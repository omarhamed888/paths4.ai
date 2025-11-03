import React from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

const Hero = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  return (
    <section className="relative pt-24 lg:pt-40 pb-20 hero-gradient overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="fade-in">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm border border-white/30 dark:border-gray-500/30 text-gray-700 dark:text-gray-200 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2 text-green-500" />
              {t('hero_tag')}
            </div>
          </div>

          <div className="fade-in fade-in-delay-1">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-gray-900 dark:text-gray-100 mb-8 leading-tight">
              <Trans i18nKey="hero_title">
                Enhance Your{" "}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
                  Productivity & Workflow
                </span>{" "}
                with AI
              </Trans>
            </h1>
          </div>

          <div className="fade-in fade-in-delay-2">
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              {t('hero_subtitle')}
            </p>
          </div>

          <div className="fade-in fade-in-delay-3">
            {/* Removed the primary and secondary CTA buttons */}
          </div>
        </div>
      </div>

      {/* Background Blur Circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-brand-primary/10 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-accent-green/10 blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;