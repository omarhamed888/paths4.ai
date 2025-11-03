import React from 'react';
import { useTranslation } from 'react-i18next';
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";

const Header = () => {
  const { t } = useTranslation();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="w-full bg-background/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div>
            <Logo />
          </div>
          
          <div className="hidden md:flex items-center gap-x-8">
            <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="text-gray-600 hover:text-brand-primary dark:text-gray-300 dark:hover:text-brand-primary transition-colors">
              {t('features')}
            </a>
            <a href="#solutions" onClick={(e) => handleNavClick(e, 'solutions')} className="text-gray-600 hover:text-brand-primary dark:text-gray-300 dark:hover:text-brand-primary transition-colors">
              {t('solutions')}
            </a>
            <a href="#footer" onClick={(e) => handleNavClick(e, 'footer')} className="text-gray-600 hover:text-brand-primary dark:text-gray-300 dark:hover:text-brand-primary transition-colors">
              {t('about')}
            </a>
          </div>
          
          <div className="flex items-center space-x-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;