import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from "./ui/Button";
import { ArrowRight, Star } from "lucide-react";

const CTA = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  return (
    <section className="py-20 brand-gradient relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="fade-in">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium mb-8">
              <Star className="w-4 h-4 mr-2 fill-current" />
              {t('cta_tag')}
            </div>
          </div>
          
          <div className="fade-in fade-in-delay-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight" dangerouslySetInnerHTML={{ __html: t('cta_title') }}>
            </h2>
          </div>
          
          <div className="fade-in fade-in-delay-2">
            <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed opacity-90">
              {t('cta_subtitle')}
            </p>
          </div>
          
          <div className="fade-in fade-in-delay-3">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4 bg-white text-brand-primary hover:bg-gray-100">
                {t('cta_primary')}
                <ArrowRight className={`w-5 h-5 ${isRtl ? 'mr-2' : 'ml-2'}`} />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-white/30 text-white hover:bg-white/10">
                {t('cta_secondary')}
              </Button>
            </div>
          </div>
          
          <div className="fade-in fade-in-delay-4 mt-12">
            <div className="flex justify-center items-center space-x-8 text-white/80">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-white/60"></div>
                <span className="text-sm">{t('cta_info_1')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-white/60"></div>
                <span className="text-sm">{t('cta_info_2')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-white/60"></div>
                <span className="text-sm">{t('cta_info_3')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-white/10 blur-3xl"></div>
      </div>
    </section>
  );
};

export default CTA;
