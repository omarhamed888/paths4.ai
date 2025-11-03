import React from 'react';

export const Logo = ({ className, inverted = false }: { className?: string; inverted?: boolean }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src="https://image2url.com/images/1761417856563-b12f3985-01e3-4caf-8ff5-31862ad6a420.png"
        alt="Paths Logo"
        className={`h-32 w-auto`}
      />
    </div>
  );
};