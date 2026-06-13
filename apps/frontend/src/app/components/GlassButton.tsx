import { ReactNode, ButtonHTMLAttributes } from 'react';

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function GlassButton({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: GlassButtonProps) {
  const baseClasses = 'app-button font-medium rounded-2xl inline-flex items-center justify-center gap-2';

  const variantClasses = {
    primary: 'app-button-primary text-white shadow-lg border border-emerald-600/15',
    secondary: 'app-button-secondary glass-button text-[var(--foreground)]',
    outline: 'app-button-outline glass-button border-2 border-black/08 text-[var(--foreground)]',
    ghost: 'app-button-ghost text-[var(--foreground)] hover:bg-white/60 hover:backdrop-blur-xl',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
