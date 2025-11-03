import React from 'react';
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from 'react-i18next';

const NotFoundPage = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-gray-100">{t('not_found_title')}</h1>
        <p className="mb-4 text-xl text-gray-600 dark:text-gray-300">{t('not_found_subtitle')}</p>
        <a href="/#" className="text-brand-primary underline hover:text-brand-primary/80">
          {t('not_found_link')}
        </a>
      </div>
    </div>
  );
};

export default NotFoundPage;
