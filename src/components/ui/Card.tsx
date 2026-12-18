import React from 'react';
import { cn } from '../../lib/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  dashed?: boolean;
  gradientHighlight?: boolean;
}

export function Card({
  hoverable = false,
  dashed = false,
  gradientHighlight = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[20px] p-6 transition-all duration-300',
        gradientHighlight
          ? 'bg-gradient-to-br from-[#6D28D9] via-[#9333EA] to-[#DB2777] border border-[#A855F7]/50 shadow-purpleGlow'
          : 'bg-card-gradient shadow-card',
        !gradientHighlight &&
          (dashed
            ? 'border border-dashed border-[#3A2E8A]'
            : 'border border-[#3A2E8A]'),
        hoverable &&
          'hover:-translate-y-1.5 hover:border-[#FF941F] hover:shadow-cardHover',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
