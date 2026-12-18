import React from 'react';
import { cn } from '../../lib/cn';

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  sublabel?: string;
}

export function Chip({
  selected = false,
  sublabel,
  className,
  children,
  type = 'button',
  ...rest
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 min-h-[40px] text-sm font-medium transition-all duration-200 border text-left',
        selected
          ? 'bg-btn-primary border-transparent text-white shadow-purpleGlow'
          : 'bg-[#0B0C28]/90 border-[#3A2E8A] text-[#F5F7FA] hover:border-[#FF941F]/80 hover:text-white',
        className
      )}
      {...rest}
    >
      <span>{children}</span>
      {sublabel && (
        <span
          className={cn(
            'text-xs',
            selected ? 'text-white/90' : 'text-[#B4BBD0]'
          )}
        >
          {sublabel}
        </span>
      )}
    </button>
  );
}
