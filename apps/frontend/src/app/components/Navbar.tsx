import { Link } from 'react-router';
import { Menu, User, Bell } from 'lucide-react';
import { GlassButton } from './GlassButton';
import { getDisplayName } from '../utils/authUser';

interface NavbarProps {
  variant?: 'landing' | 'dashboard';
  onMenuClick?: () => void;
}

export function Navbar({ variant = 'landing', onMenuClick }: NavbarProps) {
  const displayName = getDisplayName();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-navbar h-16 sm:h-20">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-2">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-lg">
            <span className="text-[var(--primary-foreground)] font-bold text-xl">H</span>
          </div>
          <span className="truncate text-xl sm:text-2xl font-bold text-[var(--foreground)]">AdityaFixPro</span>
        </Link>

        {variant === 'landing' ? (
          <>
            <div className="hidden md:flex items-center gap-8">
              <Link to="/services" className="text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors font-medium">
                Services
              </Link>
              <Link to="/about" className="text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors font-medium">
                How It Works
              </Link>
              <Link to="/pricing" className="text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors font-medium">
                Pricing
              </Link>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
              <Link to="/login">
                <GlassButton variant="ghost" size="sm" className="px-3 py-2 text-sm sm:px-6 sm:py-3 sm:text-base">
                  Login
                </GlassButton>
              </Link>
              <Link to="/signup">
                <GlassButton variant="primary" size="sm" className="px-3 py-2 text-sm sm:px-6 sm:py-3 sm:text-base">
                  <span className="hidden sm:inline">Get Started</span>
                  <span className="sm:hidden">Start</span>
                </GlassButton>
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="flex shrink-0 items-center gap-2 sm:gap-6">
              <button className="relative p-2 glass rounded-xl glass-hover transition-colors" aria-label="Notifications">
                <Bell className="w-5 h-5 text-[var(--foreground)]" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--destructive)] rounded-full"></span>
              </button>
              <button className="flex max-w-[11rem] items-center gap-2 sm:gap-3 glass px-2 sm:px-4 py-2 rounded-xl glass-hover transition-colors">
                <div className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-md">
                  <User className="w-4 h-4 text-[var(--primary-foreground)]" />
                </div>
                <span className="hidden sm:inline truncate text-[var(--foreground)] font-medium">{displayName}</span>
              </button>
            </div>
          </>
        )}

        {variant === 'dashboard' && onMenuClick && (
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 glass rounded-xl"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6 text-[var(--foreground)]" />
        </button>
        )}
      </div>
    </nav>
  );
}
