import { ReactNode, ButtonHTMLAttributes } from 'react';

interface GlassIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export function GlassIconButton({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  ...props
}: GlassIconButtonProps) {
  const baseClasses = 'app-button glass-icon flex items-center justify-center';

  const variantClasses = {
    default: 'text-[var(--foreground)] hover:bg-white/90 hover:shadow-lg',
    primary: 'text-[var(--primary)] hover:bg-blue-50/80 hover:shadow-blue-500/20 hover:shadow-lg',
    success: 'text-[var(--success)] hover:bg-green-50/80 hover:shadow-green-500/20 hover:shadow-lg',
    danger: 'text-[var(--destructive)] hover:bg-red-50/80 hover:shadow-red-500/20 hover:shadow-lg',
  };

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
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
