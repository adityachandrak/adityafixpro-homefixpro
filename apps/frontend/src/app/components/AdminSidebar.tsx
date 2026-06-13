import { Link, useLocation, useNavigate } from 'react-router';
import { LayoutDashboard, LogOut, Wrench, X } from 'lucide-react';

interface AdminSidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export function AdminSidebar({ mobileOpen, onClose }: AdminSidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { to: '/admin-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin-services', icon: Wrench, label: 'Manage Services' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <>
      <aside className="admin-sidebar-desktop hidden lg:flex fixed left-0 top-20 bottom-0 w-64 glass-navbar border-r border-white/10 p-6 flex-col z-40 will-change-transform">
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

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--foreground-secondary)] hover:text-[var(--foreground)] hover:bg-white/40 transition-all mt-auto"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
            aria-label="Close menu"
          />
          <aside className="admin-sidebar-mobile relative w-full max-w-xs sm:max-w-sm glass-navbar border-r border-white/10 p-6 overflow-y-auto z-50">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[var(--foreground)]">Menu</h2>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl glass"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5 text-[var(--foreground)]" />
              </button>
            </div>
            <nav className="flex flex-col gap-2">
              {links.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.to;

                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={onClose}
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

            <button
              type="button"
              onClick={() => {
                onClose();
                handleLogout();
              }}
              className="mt-8 flex w-full items-center gap-3 px-4 py-3 rounded-xl text-[var(--foreground-secondary)] hover:text-[var(--foreground)] hover:bg-white/40 transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </aside>
        </div>
      )}
    </>
  );
}
