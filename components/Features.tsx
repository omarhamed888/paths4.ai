import React from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/Card";
import { Brain, Zap, Target, Shield, Users, Trophy } from "lucide-react"; // Added Users and Trophy for more icon variety

const Features = () => {
  const { t } = useTranslation();

  const featuresData = [
    { icon: Brain, title: t('feature_1_title'), description: t('feature_1_desc'), color: "text-brand-primary" }, // Original Feature 1
    { icon: Users, title: t('feature_3_title'), description: t('feature_3_desc'), color: "text-accent-green" }, // Original Feature 3, icon changed from Zap to Users, color changed for visual variety
    { icon: Trophy, title: t('feature_4_title'), description: t('feature_4_desc'), color: "text-brand-primary" }, // Original Feature 4, icon changed from Target to Trophy, color changed for visual variety
    { icon: Shield, title: t('feature_5_title'), description: t('feature_5_desc'), color: "text-accent-green" } // Original Feature 5, color changed for visual variety
  ];

  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="fade-in">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              <Trans i18nKey="features_title">
                Powerful Features for{" "}
                <span className="bg-gradient-to-r from-brand-primary to-accent-green bg-clip-text text-transparent">
                  Modern Teams
                </span>
              </Trans>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t('features_subtitle')}
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto"> {/* Adjusted grid layout for 4 items */}
          {featuresData.map((feature, index) => (
            <div key={index} className={`fade-in fade-in-delay-${index % 4 + 1}`}>
              <Card className="card-elevated h-full bg-card-gradient border-0 dark:bg-gray-800 dark:border-gray-700">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-4 ${feature.color}`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;