import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { GlassInput } from '../components/GlassInput';
import { StatusBadge } from '../components/StatusBadge';
import { Search, Calendar, MapPin, Clock, DollarSign, Star, FileText } from 'lucide-react';

export function MyBookingsPage() {
  const [filter, setFilter] = useState('all');

  const bookings = [
    {
      id: 'BK-2024-1234',
      service: 'AC Repair & Maintenance',
      provider: 'TechCool Services',
      providerAvatar: '🔧',
      date: 'June 15, 2024',
      time: '2:00 PM',
      address: '123 Main Street, San Francisco',
      status: 'confirmed' as const,
      amount: '₹1,250',
      rating: null,
    },
    {
      id: 'BK-2024-1233',
      service: 'Home Cleaning',
      provider: 'SparkClean Pro',
      providerAvatar: '✨',
      date: 'June 10, 2024',
      time: '10:00 AM',
      address: '123 Main Street, San Francisco',
      status: 'completed' as const,
      amount: '₹1,000',
      rating: 5,
    },
    {
      id: 'BK-2024-1232',
      service: 'Electrical Wiring',
      provider: 'PowerFix Experts',
      providerAvatar: '⚡',
      date: 'June 18, 2024',
      time: '4:00 PM',
      address: '123 Main Street, San Francisco',
      status: 'pending' as const,
      amount: '₹1,500',
      rating: null,
    },
    {
      id: 'BK-2024-1231',
      service: 'Plumbing Services',
      provider: 'AquaFlow Solutions',
      providerAvatar: '💧',
      date: 'June 5, 2024',
      time: '11:00 AM',
      address: '123 Main Street, San Francisco',
      status: 'completed' as const,
      amount: '₹1,170',
      rating: 4,
    },
    {
      id: 'BK-2024-1230',
      service: 'Interior Painting',
      provider: 'ColorPro Painters',
      providerAvatar: '🎨',
      date: 'May 28, 2024',
      time: '9:00 AM',
      address: '123 Main Street, San Francisco',
      status: 'completed' as const,
      amount: '₹2,100',
      rating: 5,
    },
  ];

  const filteredBookings = filter === 'all'
    ? bookings
    : bookings.filter(b => b.status === filter);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="floating-shapes gradient-orbs"></div>
      <Navbar variant="dashboard" />
      <Sidebar role="customer" />

      <div className="ml-64 pt-20 p-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">My Bookings</h1>
            <p className="text-glass-secondary text-lg">View and manage all your service bookings</p>
          </div>

          {/* Search and Filter */}
          <GlassCard className="p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-glass-muted" />
                <GlassInput
                  placeholder="Search bookings by ID or service..."
                  className="pl-12"
                />
              </div>
              <div className="flex gap-2">
                {['all', 'pending', 'confirmed', 'completed'].map((status) => (
                  <GlassButton
                    key={status}
                    variant={filter === status ? 'primary' : 'secondary'}
                    size="md"
                    onClick={() => setFilter(status)}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </GlassButton>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Bookings List */}
          <div className="space-y-6">
            {filteredBookings.map((booking) => (
              <GlassCard key={booking.id} hover className="p-0 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4 flex-1">
                      {/* Provider Avatar */}
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/20 flex items-center justify-center text-3xl glass-sphere">
                        {booking.providerAvatar}
                      </div>

                      {/* Booking Details */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-xl">{booking.service}</h3>
                          <StatusBadge status={booking.status} />
                        </div>
                        <p className="text-glass-secondary mb-3">{booking.provider}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="flex items-center gap-2 text-glass-secondary text-sm">
                            <Calendar className="w-4 h-4 text-[var(--primary)]" />
                            {booking.date}
                          </div>
                          <div className="flex items-center gap-2 text-glass-secondary text-sm">
                            <Clock className="w-4 h-4 text-[var(--primary)]" />
                            {booking.time}
                          </div>
                          <div className="flex items-center gap-2 text-glass-secondary text-sm md:col-span-2">
                            <MapPin className="w-4 h-4 text-[var(--primary)]" />
                            {booking.address}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Amount */}
                    <div className="text-right ml-6">
                      <div className="text-3xl font-bold mb-1">{booking.amount}</div>
                      <div className="text-glass-muted text-xs font-mono">{booking.id}</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-black/5">
                    <div className="flex gap-3">
                      {booking.status === 'completed' && !booking.rating && (
                        <GlassButton variant="outline" size="sm">
                          <Star className="w-4 h-4" />
                          Rate Service
                        </GlassButton>
                      )}
                      {booking.status === 'completed' && booking.rating && (
                        <div className="flex items-center gap-2 px-4 py-2 glass-subtle rounded-xl">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-medium">Rated {booking.rating}/5</span>
                        </div>
                      )}
                      {booking.status === 'pending' && (
                        <GlassButton variant="outline" size="sm">
                          Cancel Booking
                        </GlassButton>
                      )}
                      {booking.status === 'confirmed' && (
                        <GlassButton variant="outline" size="sm">
                          Reschedule
                        </GlassButton>
                      )}
                    </div>
                    <div className="flex gap-3">
                      <GlassButton variant="outline" size="sm">
                        <FileText className="w-4 h-4" />
                        Invoice
                      </GlassButton>
                      <GlassButton variant="primary" size="sm">
                        View Details
                      </GlassButton>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Empty State */}
          {filteredBookings.length === 0 && (
            <GlassCard className="p-12 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/20 flex items-center justify-center glass-sphere">
                <Calendar className="w-10 h-10 text-[var(--primary)]" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">No bookings found</h3>
              <p className="text-glass-secondary mb-6">
                {filter === 'all'
                  ? "You haven't made any bookings yet"
                  : `No ${filter} bookings found`}
              </p>
              <GlassButton variant="primary" size="lg">
                Browse Services
              </GlassButton>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}
