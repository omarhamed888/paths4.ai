import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { Card } from "./ui/Card";
import { Button } from "./ui/Button";
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
    const { t } = useTranslation();
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const testimonials = [
        {
            quote: t('testimonial_1_quote'),
        },
        {
            quote: t('testimonial_2_quote'),
        },
        {
            quote: t('testimonial_3_quote'),
        },
        {
            quote: t('testimonial_4_quote'),
        },
        {
            quote: t('testimonial_5_quote'),
        },
    ];

    const checkScrollability = useCallback(() => {
        const container = scrollContainerRef.current;
        if (container) {
            const { scrollLeft, scrollWidth, clientWidth } = container;
            // Use a small tolerance to account for fractional pixel values
            setCanScrollLeft(scrollLeft > 1);
            setCanScrollRight(scrollWidth - clientWidth - scrollLeft > 1);
        }
    }, []);

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (container) {
            checkScrollability();
            container.addEventListener('scroll', checkScrollability, { passive: true });
            window.addEventListener('resize', checkScrollability);

            const observer = new MutationObserver(checkScrollability);
            observer.observe(container, { childList: true, subtree: true });

            return () => {
                container.removeEventListener('scroll', checkScrollability);
                window.removeEventListener('resize', checkScrollability);
                observer.disconnect();
            };
        }
    }, [checkScrollability, testimonials]);
    
    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const { current } = scrollContainerRef;
            const firstItem = current.children[0] as HTMLElement;
            if (firstItem) {
                const itemWidth = firstItem.offsetWidth;
                const containerStyle = window.getComputedStyle(current);
                const gap = parseFloat(containerStyle.gap) || 0;
                const scrollAmount = itemWidth + gap;
                
                const scrollDirection = direction === 'left' ? -1 : 1;
                current.scrollBy({ left: scrollAmount * scrollDirection, behavior: 'smooth' });
            }
        }
    };

    return (
        <section id="testimonials" className="py-20 bg-gray-50 dark:bg-gray-900 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <div className="fade-in">
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                            <Trans i18nKey="testimonials_title">
                                Trusted by{" "}
                                <span className="bg-gradient-to-r from-brand-primary to-accent-green bg-clip-text text-transparent">
                                    Innovators Worldwide
                                </span>
                            </Trans>
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                            {t('testimonials_subtitle')}
                        </p>
                    </div>
                </div>

                <div className="relative fade-in fade-in-delay-1">
                     <div
                        ref={scrollContainerRef}
                        dir="ltr" 
                        className="testimonial-carousel flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-6 md:gap-8 py-8 px-[calc(50%-10rem)] sm:px-[calc(50%-12rem)] md:px-[calc(50%-14rem)]"
                    >
                        {testimonials.map((item, index) => (
                           <div key={index} className="snap-center flex-shrink-0 w-80 sm:w-96 md:w-[28rem] rounded-xl">
                                <Card className="card-elevated h-full bg-card-gradient border-0 dark:bg-gray-800 dark:border-gray-700 p-6 md:p-8 flex flex-col text-left">
                                    <div>
                                        <div className="flex text-yellow-400 mb-4">
                                            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                                        </div>
                                        <blockquote className="text-gray-600 dark:text-gray-300 italic text-base md:text-lg leading-relaxed">
                                            "{item.quote}"
                                        </blockquote>
                                    </div>
                                </Card>
                           </div> 
                        ))}
                    </div>

                    <div dir="ltr" className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between items-center pointer-events-none px-2">
                        <Button 
                            variant="hero" size="icon" 
                            className="rounded-full h-12 w-12 shadow-lg pointer-events-auto transition-opacity disabled:opacity-30 disabled:cursor-not-allowed" 
                            onClick={() => scroll('left')}
                            aria-label={t('previous_testimonial')}
                            disabled={!canScrollLeft}
                         >
                            <ChevronLeft className="h-6 w-6" />
                        </Button>
                        <Button 
                            variant="hero" size="icon" 
                            className="rounded-full h-12 w-12 shadow-lg pointer-events-auto transition-opacity disabled:opacity-30 disabled:cursor-not-allowed" 
                            onClick={() => scroll('right')}
                            aria-label={t('next_testimonial')}
                            disabled={!canScrollRight}
                        >
                             <ChevronRight className="h-6 w-6" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;