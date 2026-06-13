import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { StatusBadge } from '../components/StatusBadge';
import { Briefcase, DollarSign, Star, TrendingUp, Calendar, Check, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function ProviderDashboard() {
  const stats = [
    { label: 'Assigned Jobs', value: '8', icon: Briefcase, color: 'var(--primary)', change: '+12%' },
    { label: 'Pending', value: '3', icon: Calendar, color: 'var(--warning)', change: '+5%' },
    { label: 'Revenue', value: '₹10,38,000', icon: DollarSign, color: 'var(--success)', change: '+24%' },
    { label: 'Rating', value: '4.9', icon: Star, color: 'var(--accent)', change: '+0.2' },
  ];

  const jobs = [
    {
      id: 'BK-2024-1234',
      customer: 'Sarah Johnson',
      service: 'AC Repair',
      date: 'June 15, 2024',
      time: '2:00 PM',
      status: 'pending' as const,
      amount: '₹1,250',
    },
    {
      id: 'BK-2024-1235',
      customer: 'Michael Chen',
      service: 'AC Maintenance',
      date: 'June 16, 2024',
      time: '10:00 AM',
      status: 'confirmed' as const,
      amount: '₹1,000',
    },
    {
      id: 'BK-2024-1236',
      customer: 'Emily Rodriguez',
      service: 'AC Installation',
      date: 'June 18, 2024',
      time: '4:00 PM',
      status: 'pending' as const,
      amount: '₹3,800',
    },
  ];

  const revenueData = [
    { id: 'rev-jan', month: 'Jan', revenue: 8500 },
    { id: 'rev-feb', month: 'Feb', revenue: 9200 },
    { id: 'rev-mar', month: 'Mar', revenue: 10100 },
    { id: 'rev-apr', month: 'Apr', revenue: 11300 },
    { id: 'rev-may', month: 'May', revenue: 12000 },
    { id: 'rev-jun', month: 'Jun', revenue: 12450 },
  ];

  const upcomingJobs = [
    { date: '15', day: 'Mon', jobs: 3 },
    { date: '16', day: 'Tue', jobs: 2 },
    { date: '17', day: 'Wed', jobs: 0 },
    { date: '18', day: 'Thu', jobs: 1 },
    { date: '19', day: 'Fri', jobs: 2 },
    { date: '20', day: 'Sat', jobs: 4 },
    { date: '21', day: 'Sun', jobs: 1 },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="floating-shapes"></div>
      <Navbar variant="dashboard" />
      <Sidebar role="provider" />

      <div className="ml-64 pt-20 p-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-[var(--foreground)] mb-2">Provider Dashboard</h1>
            <p className="text-[var(--foreground-secondary)] text-lg">Manage your jobs and track your earnings</p>
          </div>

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
                  <span className="text-[var(--success)] text-sm font-medium">{stat.change}</span>
                </div>
                <div className="text-4xl font-bold text-[var(--foreground)] mb-1">{stat.value}</div>
                <div className="text-[var(--foreground-secondary)]">{stat.label}</div>
              </GlassCard>
            ))}
          </div>

          {/* Revenue Chart */}
          <GlassCard className="p-8 mb-8">
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6">Revenue Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData} key="provider-revenue-chart">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" key="grid" />
                <XAxis dataKey="month" stroke="rgba(26,26,26,0.6)" key="xaxis" />
                <YAxis stroke="rgba(26,26,26,0.6)" key="yaxis" />
                <Tooltip
                  key="tooltip"
                  contentStyle={{
                    background: 'rgba(255,255,255,0.85)',
                    backdropFilter: 'blur(24px)',
                    border: '1px solid rgba(255,255,255,0.40)',
                    borderRadius: '12px',
                    color: 'var(--foreground)',
                  }}
                />
                <Bar dataKey="revenue" fill="var(--primary)" radius={[8, 8, 0, 0]} isAnimationActive={false} key="revenue-bar" />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Assigned Jobs Table */}
            <div className="lg:col-span-2">
              <GlassCard className="p-8">
                <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6">Assigned Jobs</h2>
                <div className="space-y-4">
                  {jobs.map((job) => (
                    <div key={job.id} className="glass glass-hover p-6 rounded-2xl">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-[var(--foreground)] font-semibold">{job.service}</h3>
                            <StatusBadge status={job.status} />
                          </div>
                          <p className="text-[var(--foreground-secondary)] text-sm mb-1">Customer: {job.customer}</p>
                          <p className="text-[var(--foreground-secondary)] text-sm">
                            {job.date} • {job.time}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-[var(--foreground)] mb-2">{job.amount}</div>
                          <div className="text-[var(--foreground-secondary)] text-xs">ID: {job.id}</div>
                        </div>
                      </div>
                      {job.status === 'pending' && (
                        <div className="flex gap-3">
                          <GlassButton variant="primary" size="sm" className="flex-1">
                            <Check className="w-4 h-4" />
                            Accept
                          </GlassButton>
                          <GlassButton variant="outline" size="sm" className="flex-1">
                            <X className="w-4 h-4" />
                            Reject
                          </GlassButton>
                        </div>
                      )}
                      {job.status === 'confirmed' && (
                        <div className="flex gap-3">
                          <GlassButton variant="outline" size="sm" className="flex-1">
                            En Route
                          </GlassButton>
                          <GlassButton variant="outline" size="sm" className="flex-1">
                            Start Job
                          </GlassButton>
                          <GlassButton variant="primary" size="sm" className="flex-1">
                            Complete
                          </GlassButton>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Calendar Widget */}
            <div className="lg:col-span-1">
              <GlassCard className="p-6">
                <h3 className="text-[var(--foreground)] font-semibold text-xl mb-6">This Week</h3>
                <div className="space-y-3">
                  {upcomingJobs.map((day) => (
                    <div
                      key={day.date}
                      className={`p-4 rounded-xl transition-all ${
                        day.jobs > 0 ? 'glass glass-hover' : 'bg-white/5'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-[var(--foreground)] font-semibold">{day.day}</div>
                          <div className="text-[var(--foreground-secondary)] text-sm">{day.date}</div>
                        </div>
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                            day.jobs > 0
                              ? 'bg-[var(--primary)] text-[var(--foreground)]'
                              : 'bg-white/10 text-[var(--foreground-muted)]'
                          }`}
                        >
                          {day.jobs}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Recent Earnings */}
          <GlassCard className="p-8">
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-6">Recent Earnings</h2>
            <div className="space-y-3">
              {[
                { service: 'AC Repair', customer: 'Sarah J.', amount: '₹1,250', date: 'Today' },
                { service: 'AC Maintenance', customer: 'Michael C.', amount: '₹1,000', date: 'Yesterday' },
                { service: 'AC Installation', customer: 'Emily R.', amount: '₹3,800', date: '2 days ago' },
                { service: 'AC Repair', customer: 'John D.', amount: '₹1,250', date: '3 days ago' },
              ].map((earning, i) => (
                <div key={i} className="flex items-center justify-between p-4 glass rounded-xl">
                  <div className="flex-1">
                    <h4 className="text-[var(--foreground)] font-medium">{earning.service}</h4>
                    <p className="text-[var(--foreground-secondary)] text-sm">{earning.customer}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-[var(--foreground)] font-semibold text-lg">{earning.amount}</div>
                    <div className="text-[var(--foreground-muted)] text-xs">{earning.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
