import { Link, useLocation } from 'react-router';
import {
  LayoutDashboard,
  Calendar,
  Heart,
  Star,
  CreditCard,
  Settings,
  LogOut,
  Briefcase,
  DollarSign,
} from 'lucide-react';

interface SidebarProps {
  role: 'customer' | 'provider';
}

export function Sidebar({ role }: SidebarProps) {
  const location = useLocation();

  const customerLinks = [
    { to: '/customer/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/customer/bookings', icon: Calendar, label: 'My Bookings' },
    { to: '/customer/favorites', icon: Heart, label: 'Favorites' },
    { to: '/customer/reviews', icon: Star, label: 'Reviews' },
    { to: '/customer/payments', icon: CreditCard, label: 'Payment Methods' },
    { to: '/customer/settings', icon: Settings, label: 'Settings' },
  ];

  const providerLinks = [
    { to: '/provider/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/provider/jobs', icon: Briefcase, label: 'My Jobs' },
    { to: '/provider/earnings', icon: DollarSign, label: 'Earnings' },
    { to: '/provider/calendar', icon: Calendar, label: 'Calendar' },
    { to: '/provider/reviews', icon: Star, label: 'Reviews' },
    { to: '/provider/settings', icon: Settings, label: 'Settings' },
  ];

  const links = role === 'customer' ? customerLinks : providerLinks;

  return (
    <aside className="fixed left-0 top-20 bottom-0 w-64 glass-navbar border-r border-white/10 p-6">
      <nav className="flex flex-col gap-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-lg shadow-blue-500/20'
                  : 'text-[var(--foreground-secondary)] hover:text-[var(--foreground)] hover:bg-white/40'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <Link
        to="/"
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--foreground-secondary)] hover:text-[var(--foreground)] hover:bg-white/40 transition-all mt-auto absolute bottom-6 left-6 right-6"
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Logout</span>
      </Link>
    </aside>
  );
}
