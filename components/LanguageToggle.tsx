import React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/Button";

export const LanguageToggle = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <Button
      variant="ghost"
      onClick={toggleLanguage}
      className="h-9 px-3 text-sm font-medium text-gray-600 dark:text-gray-300"
      aria-label={`Switch to ${i18n.language === 'en' ? 'Arabic' : 'English'}`}
    >
      {i18n.language === 'en' ? 'AR' : 'EN'}
    </Button>
  );
};
