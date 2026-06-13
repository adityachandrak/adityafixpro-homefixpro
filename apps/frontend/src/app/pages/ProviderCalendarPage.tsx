import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { GlassCard } from '../components/GlassCard';

export function ProviderCalendarPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="floating-shapes"></div>
      <Navbar variant="dashboard" />
      <Sidebar role="provider" />

      <div className="ml-64 pt-20 p-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-[var(--foreground)] mb-2">Calendar</h1>
            <p className="text-[var(--foreground-secondary)] text-lg">Manage your schedule and availability</p>
          </div>

          <GlassCard className="p-12 text-center">
            <div className="text-6xl mb-4">📅</div>
            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-3">Calendar Page</h2>
            <p className="text-[var(--foreground-secondary)]">This page is under construction</p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
