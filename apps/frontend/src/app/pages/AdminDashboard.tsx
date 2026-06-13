import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Briefcase, CalendarDays, CreditCard, Users, Wrench, Menu } from 'lucide-react';
import API from '../api/api';
import { AdminSidebar } from '../components/AdminSidebar';
import { GlassButton } from '../components/GlassButton';
import { GlassCard } from '../components/GlassCard';
import { Navbar } from '../components/Navbar';

type DashboardStats = {
  total_users: number;
  total_customers: number;
  total_providers: number;
  total_services: number;
  total_bookings: number;
  total_revenue: number | string;
};

export function AdminDashboard() {
  const [dashboard, setDashboard] = useState<DashboardStats | null>(null);
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await API.get('/admin/dashboard');
        setDashboard(response.data.dashboard);
      } catch (dashboardError: any) {
        setError(dashboardError.response?.data?.message || 'Failed to load admin dashboard.');
      }
    };

    fetchDashboard();
  }, []);

  const stats = [
    { label: 'Users', value: dashboard?.total_users || 0, icon: Users, color: 'var(--primary)' },
    { label: 'Providers', value: dashboard?.total_providers || 0, icon: Briefcase, color: 'var(--accent)' },
    { label: 'Services', value: dashboard?.total_services || 0, icon: Wrench, color: 'var(--success)' },
    { label: 'Bookings', value: dashboard?.total_bookings || 0, icon: CalendarDays, color: 'var(--warning)' },
    { label: 'Revenue', value: `₹${dashboard?.total_revenue || 0}`, icon: CreditCard, color: 'var(--primary)' },
  ];

  return (
    <div className="admin-page min-h-screen relative overflow-x-hidden">
      <div className="floating-shapes"></div>
      <Navbar variant="dashboard" onMenuClick={() => setSidebarOpen(true)} />
      <AdminSidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="admin-content lg:pl-64 pt-24 p-4 lg:p-8 relative z-10 min-w-0">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center justify-between mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden inline-flex w-fit items-center gap-2 px-4 py-3 rounded-2xl glass text-[var(--foreground)]"
              >
                <Menu className="w-5 h-5" />
                Menu
              </button>
              <div className="min-w-0">
                <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-2">Admin Dashboard</h1>
                <p className="text-[var(--foreground-secondary)] text-base sm:text-lg">
                  Manage services, providers, bookings and revenue.
                </p>
              </div>
            </div>

            <Link to="/admin-services/add" className="w-full sm:w-auto">
              <GlassButton variant="primary" size="md" className="w-full sm:w-auto">
                Add Service
              </GlassButton>
            </Link>
          </div>

          {error && (
            <p className="mb-6 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {stats.map((stat) => (
              <GlassCard key={stat.label} hover className="p-5 sm:p-6">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: `${stat.color}20` }}
                >
                  <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
                <div className="text-3xl font-bold text-[var(--foreground)] mb-1">{stat.value}</div>
                <div className="text-[var(--foreground-secondary)]">{stat.label}</div>
              </GlassCard>
            ))}
          </div>

          <GlassCard className="p-5 sm:p-8">
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-5 sm:mb-6">Admin Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <Link to="/admin-services">
                <GlassCard hover className="p-5 sm:p-6 h-full">
                  <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">Manage Services & Pricing</h3>
                  <p className="text-[var(--foreground-secondary)]">
                    Add services, assign providers, update prices, and deactivate old listings.
                  </p>
                </GlassCard>
              </Link>
              <Link to="/admin-services/add">
                <GlassCard hover className="p-5 sm:p-6 h-full">
                  <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">Add New Service</h3>
                  <p className="text-[var(--foreground-secondary)]">
                    Create a service with category, price, duration and provider assignment.
                  </p>
                </GlassCard>
              </Link>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
