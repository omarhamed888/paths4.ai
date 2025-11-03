import React from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { Button } from "./ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/Card";
import { ArrowRight, Briefcase, Code, Users, Lightbulb } from "lucide-react";

const Solutions = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  const solutions = [
    {
      icon: Briefcase,
      title: t('solution_1_title'),
      subtitle: t('solution_1_subtitle'), // Added subtitle
      description: t('solution_1_desc'),
      features: t('solution_1_features', { returnObjects: true }) as string[],
      color: "from-brand-primary to-brand-primary/80"
    },
    {
      icon: Users,
      title: t('solution_3_title'),
      subtitle: t('solution_3_subtitle'), // Added subtitle
      description: t('solution_3_desc'),
      features: t('solution_3_features', { returnObjects: true }) as string[],
      color: "from-brand-primary to-accent-green"
    },
  ];

  return (
    <section id="solutions" className="py-20 bg-background dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="fade-in">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              <Trans i18nKey="solutions_title">
                Our Educational Paths <span className="bg-gradient-to-r from-brand-primary to-accent-green bg-clip-text text-transparent">Tailored Just for You</span>
              </Trans>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t('solutions_subtitle')}
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <div key={index} className={`fade-in fade-in-delay-${index % 4 + 1}`}>
              <Card className="card-elevated h-full bg-card-gradient border-0 overflow-hidden group dark:bg-gray-800 dark:border-gray-700">
                <div className={`h-2 bg-gradient-to-r ${solution.color}`}></div>
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${solution.color} flex items-center justify-center text-white`}>
                      <solution.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                        {solution.title}
                      </CardTitle>
                      {/* Added CardDescription for subtitle */}
                      <CardDescription className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                        {solution.subtitle}
                      </CardDescription>
                    </div>
                  </div>
                  <CardDescription className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
                    {solution.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    {solution.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-primary"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4">
                    <Button variant="ghost" className="text-brand-primary hover:text-brand-primary/80 p-0 h-auto font-medium group dark:hover:text-brand-primary/90">
                      {t('learn_more')}
                      <ArrowRight className={`w-4 h-4 transition-transform ${isRtl ? 'mr-1 group-hover:-translate-x-1' : 'ml-1 group-hover:translate-x-1'}`} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;