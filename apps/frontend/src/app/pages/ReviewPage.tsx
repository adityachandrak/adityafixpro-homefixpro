import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { CheckCircle, MessageSquare, Star } from 'lucide-react';
import API from '../api/api';
import { GlassButton } from '../components/GlassButton';
import { GlassCard } from '../components/GlassCard';

type ReviewBooking = {
  booking_id: number;
  service_title: string;
  provider_name?: string;
  status: string;
  payment_status: string;
  total_amount: number | string;
};

export function ReviewPage() {
  const navigate = useNavigate();
  const { bookingId } = useParams();
  const [booking, setBooking] = useState<ReviewBooking | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState('published');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBooking = async () => {
      if (!bookingId) return;

      try {
        const response = await API.get(`/bookings/${bookingId}`);
        setBooking(response.data.booking);
      } catch (fetchError: any) {
        setError(fetchError.response?.data?.message || 'Failed to load booking.');
      }
    };

    fetchBooking();
  }, [bookingId]);

  const handleSubmit = async () => {
    setError('');
    setMessage('');

    if (!bookingId) {
      setError('Booking ID is missing.');
      return;
    }

    if (!comment.trim()) {
      setError('Please add a short comment before submitting your review.');
      return;
    }

    setIsSubmitting(true);

    try {
      await API.post('/reviews', {
        booking_id: Number(bookingId),
        rating,
        comment: comment.trim(),
        status,
      });

      setMessage('Review submitted successfully.');
    } catch (submitError: any) {
      setError(submitError.response?.data?.message || 'Failed to submit review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-8 py-16 relative overflow-hidden">
      <div className="floating-shapes"></div>

      <div className="w-full max-w-5xl relative z-10">
        <GlassCard className="p-8 md:p-12">
          <div className="text-center mb-10">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-emerald-500/15 flex items-center justify-center">
              <CheckCircle className="w-14 h-14 text-emerald-500" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-3">
              Payment Complete
            </h1>
            <p className="text-lg text-[var(--foreground-secondary)]">
              Share your service review with rating, comment, and review status.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <section className="lg:col-span-2">
              <GlassCard className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-8">
                  <MessageSquare className="w-7 h-7 text-[var(--primary)]" />
                  <h2 className="text-2xl font-semibold text-[var(--foreground)]">
                    Complete Your Review
                  </h2>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-3">
                    Rating
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={rating === value}
                        onClick={() => setRating(value)}
                        className={`app-button w-14 h-14 rounded-2xl border flex items-center justify-center transition-all ${
                          value <= rating
                            ? 'bg-amber-400 text-white border-amber-400 shadow-lg shadow-amber-400/25'
                            : 'glass glass-hover text-[var(--foreground-secondary)] border-transparent'
                        }`}
                      >
                        <Star className="w-6 h-6" fill={value <= rating ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-3">
                    Comment
                  </label>
                  <textarea
                    rows={6}
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    placeholder="Write your experience with the provider..."
                    className="w-full px-5 py-4 rounded-2xl glass text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-all"
                  ></textarea>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-3">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    className="w-full px-5 py-4 rounded-2xl glass text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-all"
                  >
                    <option value="published">Published</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>

                {error && (
                  <p className="mb-5 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                {message && (
                  <p className="mb-5 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700">
                    {message}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <GlassButton
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => navigate('/customer/dashboard')}
                  >
                    Skip for Now
                  </GlassButton>
                  <GlassButton
                    type="button"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting || Boolean(message)}
                    onClick={handleSubmit}
                  >
                    Submit Review
                  </GlassButton>
                </div>
              </GlassCard>
            </section>

            <aside>
              <GlassCard className="p-6 sticky top-8">
                <h3 className="text-xl font-semibold text-[var(--foreground)] mb-6">
                  Booking Status
                </h3>

                <div className="space-y-5">
                  <div>
                    <p className="text-sm text-[var(--foreground-secondary)] mb-1">Booking ID</p>
                    <p className="font-semibold text-[var(--foreground)]">#{bookingId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--foreground-secondary)] mb-1">Service</p>
                    <p className="font-semibold text-[var(--foreground)]">
                      {booking?.service_title || 'Loading service...'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--foreground-secondary)] mb-1">Provider</p>
                    <p className="font-semibold text-[var(--foreground)]">
                      {booking?.provider_name || 'Provider assigned'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--foreground-secondary)] mb-1">Booking Status</p>
                    <p className="font-semibold capitalize text-[var(--foreground)]">
                      {booking?.status?.replaceAll('_', ' ') || 'Confirmed'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--foreground-secondary)] mb-1">Payment Status</p>
                    <p className="font-semibold capitalize text-emerald-600">
                      {booking?.payment_status || 'Paid'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--foreground-secondary)] mb-1">Amount</p>
                    <p className="font-semibold text-[var(--foreground)]">
                      ₹{Number(booking?.total_amount || 0).toFixed(0)}
                    </p>
                  </div>
                </div>

                {message && (
                  <Link to="/customer/dashboard" className="block mt-8">
                    <GlassButton variant="primary" size="lg" className="w-full">
                      Go to Dashboard
                    </GlassButton>
                  </Link>
                )}
              </GlassCard>
            </aside>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
