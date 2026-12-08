import React from 'react';

export default function BrandLogo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={isLight ? '#15549A' : '#15549A'}
        />
        <path
          d="M11 10.5H25V14H15V16.8H23V20.2H15V25.5H11V10.5Z"
          fill="#FFFFFF"
        />
        <circle cx="23.5" cy="23.5" r="2.5" fill="#93C5FD" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`text-base font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-[#06142E]'
          }`}
        >
          Fresh Consultant
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-wider ${
            isLight ? 'text-slate-300' : 'text-[#64748B]'
          }`}
        >
          PT Fresh Galang Mandiri
        </span>
      </div>
    </div>
  );
}
