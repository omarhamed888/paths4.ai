

import React from 'react';
import { useTranslation } from 'react-i18next';
import { Logo } from "./Logo";
import { Mail, Facebook, Instagram } from "lucide-react"; // Added Instagram, removed Twitter and Linkedin

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
);


const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer id="footer" className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4 md:max-w-md">
            <Logo inverted={true} />
            <p className="text-gray-400 leading-relaxed">
              {t('footer_desc')}
            </p>
            <div className="flex space-x-4 pt-2">
              {/* Removed Twitter and LinkedIn icons as per user request */}
              <a href="https://www.facebook.com/share/1FciCM5Yww/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/paths4ai?igsh=MWx5dm9zaDhuYWxlcQ==" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/201063232724" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a href="mailto:info@paths4a.com" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Removed the "Our Programs" section */}
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            {t('footer_copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;