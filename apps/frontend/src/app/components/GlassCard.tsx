import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = '', hover = false }: GlassCardProps) {
  return (
    <div className={`glass-card ${hover ? 'glass-hover' : ''} ${className}`}>
      {children}
    </div>
  );
}
