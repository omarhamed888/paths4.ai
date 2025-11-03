
import React from 'react';
import { useTranslation, Trans } from 'react-i18next';

const partners = [
  { name: 'Google for Startups', logo: 'https://image2url.com/images/1759851225081-4ce14480-1569-4c24-8e35-9bf44a462c58.png' },
  { name: 'AWS', logo: 'https://image2url.com/images/1759851240876-57487f4e-3a61-4750-ae3e-5dc55f35afb2.webp' },
  { name: 'Vercel', logo: 'https://image2url.com/images/1759851282320-91ac24ef-6128-43f5-8b13-90eee132f159.webp' },
  { name: 'OpenAI', logo: 'https://image2url.com/images/1759851317769-c22cc2e9-c3d9-4d7f-9b89-6d1901b5f2b9.jpeg' },
  { name: 'New Partner 1', logo: 'https://image2url.com/images/1761416701575-cf662108-3bbb-4d86-adf6-eda1b2500f4d.png' },
  { name: 'New Partner 2', logo: 'https://image2url.com/images/1761416772947-2a765ca8-5460-4da3-9b3e-ab020d7977e6.png' },
];


const Partners = () => {
  const { t } = useTranslation();

  // Duplicate the array to create a seamless loop for the animation
  // The provided CSS assumes 7 unique slides duplicated, so total 14.
  // We have 6 partners, so let's adjust for the CSS. The CSS will animate calc(-250px * 7).
  // To make it loop, we need at least 7 unique items + enough duplicates to fill the track.
  // For 6 partners, duplicating them once will give 12. Duplicating twice (partners + partners + partners) will give 18.
  // Let's use partners + partners to meet the `width: calc(250px * 14);` if each slide is 250px.
  // This will show 6 + 6 = 12, so the last two partners will wrap around prematurely.
  // We need at least `partners.length * 2` for a perfect loop with a full slide-track width calculation.
  // Since the CSS has `calc(-250px * 7)` for 7 slides worth of movement, we should make sure the track has at least 7+1 = 8 unique visible items.
  // Let's ensure enough items so that when 7 slide widths scroll, the original set starts again.
  // (partners.length * 2) should be sufficient if the CSS `calc(-250px * 7)` means 7 slides from the beginning.
  const extendedPartners = [...partners, ...partners];


  return (
    <section id="partners" className="py-20 bg-background dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="fade-in">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              <Trans i18nKey="partners_title">
                Our Esteemed{' '}
                <span className="bg-gradient-to-r from-brand-primary to-accent-green bg-clip-text text-transparent">
                  Partners
                </span>
              </Trans>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t('partners_subtitle')}
            </p>
          </div>
        </div>

        <div className="fade-in fade-in-delay-1">
          <div className="slider">
            <div className="slide-track">
              {extendedPartners.map((partner, index) => (
                <div key={index} className="slide">
                  <img src={partner.logo} height="100" width="250" alt={`${partner.name} logo`} />
                </div>
              ))}
              {/* Duplicate again to ensure sufficient content for seamless loop based on CSS animation */}
              {extendedPartners.map((partner, index) => (
                <div key={`dup-${index}`} className="slide">
                  <img src={partner.logo} height="100" width="250" alt={`${partner.name} logo`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;