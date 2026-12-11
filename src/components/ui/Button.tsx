import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

interface LinkButtonProps extends BaseProps {
  to: string;
  href?: never;
  onClick?: never;
  type?: never;
}

interface ExternalLinkButtonProps extends BaseProps {
  href: string;
  to?: never;
  onClick?: never;
  type?: never;
  target?: string;
  rel?: string;
}

interface NativeButtonProps
  extends BaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> {
  to?: never;
  href?: never;
}

export type ButtonProps = LinkButtonProps | ExternalLinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#172B3A] text-white border border-[#172B3A] shadow-[0_8px_20px_-6px_rgba(23,43,58,0.42)] hover:bg-[#223B4E] hover:border-[#223B4E] hover:shadow-[0_12px_26px_-6px_rgba(23,43,58,0.48)] hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-[#263D4C] text-white border border-[#263D4C] shadow-[0_8px_20px_-6px_rgba(23,43,58,0.35)] hover:bg-[#172B3A] hover:border-[#172B3A] hover:-translate-y-0.5 active:translate-y-0',
  outline:
    'bg-white/80 text-[#172B3A] border border-[#172B3A]/25 shadow-[0_4px_14px_-4px_rgba(23,43,58,0.08)] hover:border-[#B99A62] hover:bg-white hover:shadow-[0_8px_20px_-6px_rgba(23,43,58,0.16)] hover:-translate-y-0.5 active:translate-y-0',
  ghost: 'bg-transparent text-[#252B30] border border-transparent hover:bg-[#172B3A]/5',
  gold: 'bg-[#B99A62] text-white border border-[#B99A62] shadow-[0_8px_20px_-6px_rgba(185,154,98,0.45)] hover:bg-[#a68852] hover:border-[#a68852] hover:-translate-y-0.5 active:translate-y-0',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) => {
  const baseClasses =
    'group inline-flex items-center justify-center gap-2.5 rounded-md font-medium tracking-wide transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap';
  const combinedClasses = `${baseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('to' in rest && rest.to !== undefined) {
    return (
      <Link to={rest.to} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && rest.href !== undefined) {
    const { href, target, rel } = rest;
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={combinedClasses}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    'className' | 'children'
  >;

  return (
    <button type={buttonProps.type ?? 'button'} className={combinedClasses} {...buttonProps}>
      {children}
    </button>
  );
};
