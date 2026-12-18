import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'white' | 'outlineWhite';

interface BaseButtonProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type ActionButtonProps = BaseButtonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
    href?: undefined;
  };

type RouterLinkButtonProps = BaseButtonProps & {
  to: string;
  href?: undefined;
  onClick?: () => void;
};

type ExternalLinkButtonProps = BaseButtonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

export type ButtonProps = ActionButtonProps | RouterLinkButtonProps | ExternalLinkButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-btn-primary text-white shadow-purpleGlow hover:brightness-110 active:scale-[0.99]',
  accent:
    'bg-[#FF941F] text-[#070816] font-semibold shadow-orangeGlow hover:bg-[#FFB35C] active:scale-[0.99]',
  secondary:
    'bg-[#0E1030]/60 text-[#F5F7FA] border border-[#3B2F73] hover:border-[#FF941F] hover:text-white active:scale-[0.99]',
  white:
    'bg-white text-[#070816] font-semibold shadow-lg hover:bg-[#F5F7FA]/90 active:scale-[0.99]',
  outlineWhite:
    'bg-white/10 text-white border border-white/40 hover:bg-white/20 hover:border-white active:scale-[0.99]',
};

export function Button(props: ButtonProps) {
  const variant = props.variant ?? 'primary';

  const baseClasses = cn(
    'inline-flex items-center justify-center gap-2 rounded-full min-h-[48px] px-6 py-2.5 text-sm font-medium transition-all duration-200 select-none disabled:opacity-50 disabled:cursor-not-allowed',
    variantStyles[variant],
    props.className
  );

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={baseClasses}>
        {props.children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const anchorProps = { ...props };
    delete anchorProps.variant;
    return (
      <a {...anchorProps} href={props.href} className={baseClasses}>
        {props.children}
      </a>
    );
  }

  const buttonProps = { ...props };
  delete buttonProps.variant;
  return (
    <button
      type={props.type ?? 'button'}
      {...buttonProps}
      className={baseClasses}
    >
      {props.children}
    </button>
  );
}
