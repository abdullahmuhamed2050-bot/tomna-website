import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface TomnaLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const TomnaLogo: React.FC<TomnaLogoProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const { t } = useLanguage();
  const textColor = variant === 'light' ? '#FFFFFF' : '#101A56';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {variant === 'dark' ? (
        <img
          src="/images/tomna-logo.webp"
          alt="Tomna logo"
          className="h-10 sm:h-11 w-auto object-contain shrink-0"
        />
      ) : (
        <>
          <img
            src="/images/tomna-emblem-gold.svg"
            alt="Tomna emblem"
            className="h-9 w-auto object-contain shrink-0"
          />
          <div className="flex flex-col leading-none">
            <span
              className="font-serif text-[25px] font-bold tracking-tight"
              style={{ color: textColor }}
            >
              tomna
              <sup className="ms-0.5 text-[10px] font-sans font-semibold opacity-70">
                ™
              </sup>
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C6A765]">
              {t.brandTagline}
            </span>
          </div>
        </>
      )}
    </div>
  );
};
