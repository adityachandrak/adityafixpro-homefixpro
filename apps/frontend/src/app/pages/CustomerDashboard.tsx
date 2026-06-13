import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { StatusBadge } from '../components/StatusBadge';
import { Calendar, DollarSign, Star, Clock, TrendingUp } from 'lucide-react';
import { getFirstName } from '../utils/authUser';
import API from '../api/api';

type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'assigned'
  | 'accepted'
  | 'on_the_way'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

type CustomerBooking = {
  booking_id: number;
  service_title: string;
  provider_name?: string | null;
  booking_date: string;
  booking_time: string;
  status: BookingStatus;
  payment_status: string;
  total_amount: string | number;
  review_id?: number | null;
  created_at?: string;
};

const activeBookingStatuses = new Set([
  'pending',
  'confirmed',
  'assigned',
  'accepted',
  'on_the_way',
  'in_progress',
]);

function formatCurrency(value: string | number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
}

function formatDate(value: string) {
  if (!value) return 'Date pending';

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value));
}

function formatTime(value: string) {
  if (!value) return 'Time pending';
  const [hours = '0', minutes = '0'] = value.split(':');
  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0, 0);

  return new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

function getActivityLabel(booking: CustomerBooking) {
  if (booking.status === 'completed') return 'Service completed';
  if (booking.payment_status === 'paid') return 'Payment successful';
  if (booking.status === 'confirmed') return 'Booking confirmed';
  if (booking.status === 'cancelled') return 'Booking cancelled';
  return 'Booking created';
}

function getBadgeStatus(status: BookingStatus) {
  if (status === 'assigned' || status === 'accepted' || status === 'on_the_way' || status === 'in_progress') {
    return 'in-progress';
  }

  if (status === 'completed' || status === 'cancelled' || status === 'confirmed') {
    return status;
  }

  return 'pending';
}

export function CustomerDashboard() {
  const firstName = getFirstName();
  const [bookings, setBookings] = useState<CustomerBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      try {
        setError('');
        const response = await API.get('/bookings/my-bookings');
        if (!isMounted) return;

        setBookings(response.data.bookings || []);
      } catch (dashboardError: any) {
        if (!isMounted) return;
        setError(dashboardError.response?.data?.message || 'Failed to load dashboard.');
        setBookings([]);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  const dashboard = useMemo(() => {
    const upcoming = bookings.filter((booking) => activeBookingStatuses.has(booking.status));
    const completed = bookings.filter((booking) => booking.status === 'completed');
    const pendingReviews = bookings.filter(
      (booking) =>
        (booking.status === 'completed' || booking.payment_status === 'paid') && !booking.review_id
    );
    const totalSpent = bookings
      .filter((booking) => booking.payment_status === 'paid')
      .reduce((sum, booking) => sum + Number(booking.total_amount || 0), 0);

    return {
      upcoming,
      completed,
      pendingReviews,
      totalSpent,
    };
  }, [bookings]);

  const stats = [
    { label: 'Upcoming', value: String(dashboard.upcoming.length), icon: Calendar, color: 'var(--primary)' },
    { label: 'Completed', value: String(dashboard.completed.length), icon: TrendingUp, color: 'var(--success)' },
    { label: 'Pending Reviews', value: String(dashboard.pendingReviews.length), icon: Star, color: 'var(--warning)' },
    { label: 'Total Spent', value: formatCurrency(dashboard.totalSpent), icon: DollarSign, color: 'var(--accent)' },
  ];

  const upcomingBookings = dashboard.upcoming.slice(0, 3);
  const recentActivity = bookings.slice(0, 4).map((booking) => ({
    action: getActivityLabel(booking),
    service: booking.service_title,
    time: booking.created_at ? formatDate(booking.created_at) : 'Recently',
  }));

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="floating-shapes"></div>
      <Navbar variant="dashboard" />
      <Sidebar role="customer" />

      <div className="ml-64 pt-20 p-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-[var(--foreground)] mb-2">Welcome back, {firstName}! 👋</h1>
            <p className="text-[var(--foreground-secondary)] text-lg">Here's what's happening with your bookings</p>
          </div>

          {error && (
            <GlassCard className="p-4 mb-6 border border-red-400/30">
              <p className="text-red-600">{error}</p>
            </GlassCard>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => (
              <GlassCard key={stat.label} hover className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: `${stat.color}20` }}
                  >
                    <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                  </div>
                </div>
                <div className="text-4xl font-bold text-[var(--foreground)] mb-1">{stat.value}</div>
                <div className="text-[var(--foreground-secondary)]">{stat.label}</div>
              </GlassCard>
            ))}
          </div>

          {/* Upcoming Bookings */}
          <GlassCard className="p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-[var(--foreground)]">Upcoming Bookings</h2>
              <Link to="/customer/bookings">
                <GlassButton variant="outline" size="sm">View All</GlassButton>
              </Link>
            </div>

            <div className="space-y-4">
              {isLoading && (
                <div className="glass p-6 rounded-2xl text-[var(--foreground-secondary)]">
                  Loading your bookings...
                </div>
              )}

              {!isLoading && upcomingBookings.length === 0 && (
                <div className="glass p-8 rounded-2xl text-center">
                  <h3 className="text-[var(--foreground)] font-semibold text-lg mb-2">No upcoming bookings</h3>
                  <p className="text-[var(--foreground-secondary)] mb-5">
                    New bookings you create will appear here automatically.
                  </p>
                  <Link to="/services">
                    <GlassButton variant="primary" size="sm">Book a Service</GlassButton>
                  </Link>
                </div>
              )}

              {!isLoading && upcomingBookings.map((booking) => (
                <div key={booking.booking_id} className="glass glass-hover p-6 rounded-2xl">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <h3 className="text-[var(--foreground)] font-semibold text-lg">{booking.service_title}</h3>
                        <StatusBadge status={getBadgeStatus(booking.status)} />
                      </div>
                      <p className="text-[var(--foreground-secondary)] mb-2">
                        {booking.provider_name || 'Provider not assigned'}
                      </p>
                      <div className="flex items-center gap-6 text-[var(--foreground-secondary)] text-sm">
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {formatDate(booking.booking_date)}
                        </span>
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {formatTime(booking.booking_time)}
                        </span>
                        <span className="text-[var(--foreground)] font-semibold">
                          {formatCurrency(booking.total_amount)}
                        </span>
                      </div>
                    </div>
                    <GlassButton variant="primary" size="sm">View Details</GlassButton>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Booking Timeline */}
            <GlassCard className="p-8">
              <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6">Booking Timeline</h2>
              <div className="space-y-6">
                {bookings.length === 0 ? (
                  <p className="text-[var(--foreground-secondary)]">
                    No booking timeline yet. Your booking progress will appear after you book a service.
                  </p>
                ) : (
                  [
                    { label: 'Booking Created', status: bookings.length > 0 ? 'completed' : 'pending' },
                    { label: 'Upcoming Bookings', status: dashboard.upcoming.length > 0 ? 'current' : 'pending' },
                    { label: 'Completed Services', status: dashboard.completed.length > 0 ? 'completed' : 'pending' },
                    { label: 'Pending Reviews', status: dashboard.pendingReviews.length > 0 ? 'current' : 'pending' },
                    { label: 'Payment History', status: dashboard.totalSpent > 0 ? 'completed' : 'pending' },
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          step.status === 'completed'
                            ? 'bg-[var(--success)]'
                            : step.status === 'current'
                            ? 'bg-[var(--primary)] ring-4 ring-blue-500/30'
                            : 'bg-white/20'
                        }`}
                      >
                        <span className="text-[var(--foreground)] font-semibold">{i + 1}</span>
                      </div>
                      <div className="flex-1">
                        <div className={`text-[var(--foreground)] ${step.status === 'pending' ? 'opacity-50' : ''}`}>
                          {step.label}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </GlassCard>

            {/* Recent Activity */}
            <GlassCard className="p-8">
              <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.length === 0 ? (
                  <p className="text-[var(--foreground-secondary)]">
                    No recent activity yet.
                  </p>
                ) : (
                  recentActivity.map((activity, i) => (
                    <div key={i} className="flex items-start gap-4 pb-4 border-b border-white/10 last:border-0">
                      <div className="w-2 h-2 rounded-full bg-[var(--primary)] mt-2"></div>
                      <div className="flex-1">
                        <p className="text-[var(--foreground)] font-medium">{activity.action}</p>
                        <p className="text-[var(--foreground-secondary)] text-sm">{activity.service}</p>
                        <p className="text-[var(--foreground-muted)] text-xs mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
