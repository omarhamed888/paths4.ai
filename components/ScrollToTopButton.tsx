
import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { Button } from './ui/Button';

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <Button
        variant="hero"
        size="icon"
        onClick={scrollToTop}
        className={`rounded-full h-12 w-12 shadow-lg transition-all duration-300 ease-in-out transform ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
        aria-label="Scroll to top"
        style={{
          pointerEvents: isVisible ? 'auto' : 'none',
        }}
      >
        <ChevronUp className="h-6 w-6" />
      </Button>
    </div>
  );
};

export default ScrollToTopButton;