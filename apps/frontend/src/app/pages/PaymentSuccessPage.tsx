import { Link } from 'react-router';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { CheckCircle, Download, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';

export function PaymentSuccessPage() {
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    setConfetti(true);
    const timer = setTimeout(() => setConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-8 relative overflow-hidden">
      <div className="floating-shapes"></div>

      {/* Success Animation */}
      {confetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background: ['#3B82F6', '#22C55E', '#8B5CF6', '#F59E0B', '#EC4899'][
                    Math.floor(Math.random() * 5)
                  ],
                }}
              ></div>
            </div>
          ))}
        </div>
      )}

      <div className="w-full max-w-3xl relative z-10">
        <GlassCard className="p-12 text-center">
          {/* Success Icon */}
          <div className="mb-8 relative">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-[var(--success)]/30 to-[var(--success)]/10 flex items-center justify-center animate-pulse">
              <CheckCircle className="w-20 h-20 text-[var(--success)]" strokeWidth={2} />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-bold text-[var(--foreground)] mb-4">Payment Successful!</h1>
          <p className="text-xl text-[var(--foreground-secondary)] mb-12">
            Your booking has been confirmed and the service provider has been notified
          </p>

          {/* Booking Details */}
          <GlassCard className="p-8 mb-8 text-left">
            <h3 className="text-[var(--foreground)] font-semibold text-xl mb-6 text-center">Booking Details</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-[var(--foreground-secondary)] text-sm mb-1">Booking ID</p>
                <p className="text-[var(--foreground)] font-semibold text-lg font-mono">#BK-2024-1234</p>
              </div>

              <div>
                <p className="text-[var(--foreground-secondary)] text-sm mb-1">Payment ID</p>
                <p className="text-[var(--foreground)] font-semibold text-lg font-mono">#PAY-2024-5678</p>
              </div>

              <div>
                <p className="text-[var(--foreground-secondary)] text-sm mb-1">Service</p>
                <p className="text-[var(--foreground)] font-semibold text-lg">AC Repair & Maintenance</p>
              </div>

              <div>
                <p className="text-[var(--foreground-secondary)] text-sm mb-1">Amount Paid</p>
                <p className="text-[var(--foreground)] font-semibold text-lg">₹1,440</p>
              </div>

              <div>
                <p className="text-[var(--foreground-secondary)] text-sm mb-1">Date</p>
                <p className="text-[var(--foreground)] font-semibold text-lg">June 15, 2024</p>
              </div>

              <div>
                <p className="text-[var(--foreground-secondary)] text-sm mb-1">Time</p>
                <p className="text-[var(--foreground)] font-semibold text-lg">2:00 PM</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-[var(--foreground-secondary)] text-sm mb-2">Service Address</p>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--primary)] mt-1" />
                <p className="text-[var(--foreground)] font-medium">
                  123 Main Street, San Francisco, CA 94102
                </p>
              </div>
            </div>
          </GlassCard>

          {/* Provider Info */}
          <GlassCard className="p-6 mb-8">
            <div className="flex items-center justify-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-3xl">
                🔧
              </div>
              <div className="text-left">
                <p className="text-[var(--foreground-secondary)] text-sm mb-1">Service Provider</p>
                <h4 className="text-[var(--foreground)] font-semibold text-xl">TechCool Services</h4>
                <p className="text-[var(--foreground-secondary)] text-sm">Will arrive on time • 4.9★ rating</p>
              </div>
            </div>
          </GlassCard>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <GlassButton variant="outline" size="lg">
              <Download className="w-5 h-5" />
              Download Invoice
            </GlassButton>
            <Link to="/customer/dashboard" className="w-full">
              <GlassButton variant="primary" size="lg" className="w-full">
                <MapPin className="w-5 h-5" />
                Track Booking
              </GlassButton>
            </Link>
          </div>

          {/* Additional Info */}
          <div className="space-y-4">
            <GlassCard className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--primary)]/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-[var(--primary)]" />
                </div>
                <div className="text-left">
                  <h4 className="text-[var(--foreground)] font-semibold mb-2">What happens next?</h4>
                  <ul className="text-[var(--foreground-secondary)] text-sm space-y-1">
                    <li>• You'll receive a confirmation email shortly</li>
                    <li>• The service provider will contact you 24 hours before the appointment</li>
                    <li>• You can track your booking status in your dashboard</li>
                  </ul>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--success)]/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-[var(--success)]" />
                </div>
                <div className="text-left">
                  <h4 className="text-[var(--foreground)] font-semibold mb-1">100% Money Back Guarantee</h4>
                  <p className="text-[var(--foreground-secondary)] text-sm">
                    If you're not satisfied, we'll refund you in full within 24 hours
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Back to Dashboard Link */}
          <Link to="/customer/dashboard" className="inline-block mt-8 text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors">
            ← Back to Dashboard
          </Link>
        </GlassCard>
      </div>
    </div>
  );
}
