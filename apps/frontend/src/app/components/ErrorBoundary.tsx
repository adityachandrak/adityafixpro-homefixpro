import { Link, useRouteError } from 'react-router';
import { GlassCard } from './GlassCard';
import { GlassButton } from './GlassButton';
import { AlertCircle } from 'lucide-react';

export function ErrorBoundary() {
  const error = useRouteError() as Error | { statusText?: string; message?: string };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-8">
      <div className="floating-shapes"></div>

      <GlassCard className="p-12 max-w-2xl w-full relative z-10">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-[var(--destructive)]/20 flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-[var(--destructive)]" />
          </div>

          <h1 className="text-4xl font-bold text-[var(--foreground)] mb-4">
            Oops! Something went wrong
          </h1>

          <p className="text-[var(--foreground-secondary)] mb-8">
            {error instanceof Error
              ? error.message
              : 'statusText' in error
              ? error.statusText
              : 'An unexpected error occurred'}
          </p>

          <div className="flex gap-4 justify-center">
            <Link to="/">
              <GlassButton variant="primary" size="lg">
                Go Home
              </GlassButton>
            </Link>
            <GlassButton
              variant="outline"
              size="lg"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </GlassButton>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
