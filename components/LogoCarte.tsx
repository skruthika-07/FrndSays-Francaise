import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export default function LogoCarte({ size = 'md', showText = true }: LogoProps) {
  const sizeClasses = {
    sm: { container: 'h-6 sm:h-8', icon: 'h-5 sm:h-7', text: 'text-base sm:text-xl', sub: 'text-[7px] sm:text-[9px]', gap: 'gap-2 sm:gap-4' },
    md: { container: 'h-9 sm:h-12', icon: 'h-7 sm:h-10', text: 'text-xl sm:text-3xl', sub: 'text-[9px] sm:text-[11px]', gap: 'gap-2.5 sm:gap-4' },
    lg: { container: 'h-12 sm:h-16', icon: 'h-10 sm:h-14', text: 'text-2xl sm:text-4xl', sub: 'text-[10px] sm:text-sm', gap: 'gap-3 sm:gap-4' },
  };

  const currentSize = sizeClasses[size];

  return (
    <div className={`flex items-center ${currentSize.gap} ${currentSize.container} group font-sans`}>
      <div className={`${currentSize.icon} aspect-[3/4] relative select-none rounded-md overflow-hidden group-hover:-translate-y-1 transition-all duration-300`}>
        <div className="absolute inset-0 bg-[#FFF9F5] border border-gray-100 shadow-sm" />
        <div className="absolute inset-0 flex flex-col -rotate-12 translate-y-2 scale-125 opacity-90">
          <div className="h-1/3 bg-[#4A78FF]" />
          <div className="h-1/3 bg-white" />
          <div className="h-1/3 bg-[#E76F6F]" />
        </div>
        <div className="absolute inset-[15%] bg-white/70 backdrop-blur-[2px] rounded border border-white/50 flex items-center justify-center p-[10%]">
          <svg viewBox="0 0 24 24" className="w-full h-full text-[#1F2937]" fill="currentColor">
            <path d="M21.5,21.5 H19.2 C18.9,19.9 18.5,18.4 18,17 C16.5,13 15,10.5 13.5,9.2 C14.2,8.8 14.8,8 14.8,7.2 V6 C14.8,4.5 13.5,3.2 12,3.2 C10.5,3.2 9.2,4.5 9.2,6 V7.2 C9.2,8 9.8,8.8 10.5,9.2 C9,10.5 7.5,13 6,17 C5.5,18.4 5.1,19.9 4.8,21.5 H2.5 V23.2 H21.5 V21.5 Z M12,4.8 C12.7,4.8 13.2,5.3 13.2,6 V7.2 C13.2,7.9 12.7,8.4 12,8.4 C11.3,8.4 10.8,7.9 10.8,7.2 V6 C10.8,5.3 11.3,4.8 12,4.8 Z M7.5,21.5 C7.8,20.1 8.1,18.8 8.6,17.6 C9.8,14.6 11,12.5 12,11.5 C13,12.5 14.2,14.6 15.4,17.6 C15.9,18.8 16.2,20.1 16.5,21.5 H7.5 Z" />
          </svg>
        </div>
        <div className="absolute bottom-1 right-1 h-3 w-3 rounded-full bg-[#FFD166] shadow border border-white flex items-center justify-center transition-transform duration-300 group-hover:scale-125">
          <svg viewBox="0 0 24 24" className="h-1.5 w-1.5 text-gray-900 fill-current">
            <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
          </svg>
        </div>
      </div>
      {showText && (
        <div className="flex flex-col justify-center select-none mt-1">
          <h1 className={`${currentSize.text} font-serif font-medium tracking-tight text-[#1F2937] leading-none`}>FrndSays</h1>
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex gap-0.5 items-center">
              <span className="h-1.5 w-1 bg-[#4A78FF] rounded-l-full"/>
              <span className="h-1.5 w-1 bg-[#FFF9F5]"/>
              <span className="h-1.5 w-1 bg-[#E76F6F] rounded-r-full"/>
            </div>
            <span className={`${currentSize.sub} uppercase font-semibold tracking-[0.3em] text-[#1F2937]/70`}>Française</span>
          </div>
        </div>
      )}
    </div>
  );
}