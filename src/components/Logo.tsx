import React from 'react';
import logoImage from '../assets/optimized/logo_default.webp';
import { ImageWithFallback } from './ImageWithFallback';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
  imgClassName?: string;
  logoSrc?: string;
  useReferenceTextStyle?: boolean;
  isLink?: boolean;
  isNavbar?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = '',
  imgClassName = 'w-full',
  logoSrc = logoImage,
  useReferenceTextStyle = false,
  isLink = true,
  isNavbar = false,
}) => {
  const iconDimensions = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9 sm:w-10 sm:h-10',
    lg: 'w-12 h-12',
  }[size];

  const titleSize = {
    sm: 'text-sm font-bold tracking-tight',
    md: 'text-base font-bold tracking-tight',
    lg: 'text-xl font-extrabold tracking-tight',
  }[size];

  const subtitleSize = {
    sm: 'text-xs tracking-wider',
    md: 'text-xs tracking-wider',
    lg: 'text-xs tracking-wider',
  }[size];

  const content = (
    <div id="company-logo-brand" className={`flex items-center gap-2 sm:gap-3 select-none min-w-0 ${className}`}>
      {/* Neumorphic tactile disc holding the Nature Nesta logo emblem */}
      <div
        className={`${
          isNavbar ? 'h-[43px] w-[43px] pl-[4px] -ml-[5px] -mr-[4px] mt-0 mb-[2px]' : iconDimensions
        } rounded-full flex items-center justify-center neu-small-extruded p-1 bg-[#E0E5EC] flex-shrink-0 transition-transform duration-300 group-hover:scale-105 overflow-hidden`}
      >
        <ImageWithFallback
          src={logoSrc}
          alt="Naturenesta Soluutions Private Limited"
          loading="eager"
          decoding="async"
          className={`${imgClassName} h-full object-contain rounded-full`}
        />
      </div>

      <div className={`flex flex-col text-left min-w-0 ${useReferenceTextStyle ? 'logo-reference-font' : ''}`}>
        {useReferenceTextStyle ? (
          <span
            className={`uppercase ${
              isNavbar ? 'text-[20px]' : size === 'lg' ? 'text-xl sm:text-[22px]' : 'text-base sm:text-lg'
            } font-bold tracking-[0.015em] leading-[0.95] flex items-center gap-0 whitespace-nowrap`}
          >
            <span className="logo-reference-title">NATURE</span>
            <span className="logo-reference-title">NESTA</span>
          </span>
        ) : (
          <span className={`font-display text-[#207A3B] uppercase ${titleSize} leading-none flex items-center gap-1.5`}>
            <span>NATURE</span>
            <span className="text-[#207A3B]">NESTA</span>
          </span>
        )}
        {showSubtitle && (
          useReferenceTextStyle ? (
            <span
              className={`logo-reference-subtitle mt-0.5 pr-0 pb-0 mr-0 mb-0 font-bold ${
                isNavbar ? 'text-[13px]' : size === 'lg' ? 'text-sm' : 'text-xs'
              } leading-none tracking-[0.01em] sm:tracking-[0.04em] truncate`}
            >
              Soluutions Private Limited
            </span>
          ) : (
            <span className={`font-sans text-[#207A3B] font-semibold ${subtitleSize} mt-0.5 truncate`}>
              Soluutions Pvt Ltd
            </span>
          )
        )}
      </div>
    </div>
  );

  if (isLink) {
    return (
      <a href="#home" className="inline-block min-w-0 max-w-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF434F] rounded-2xl p-1 -m-1">
        {content}
      </a>
    );
  }

  return content;
};

