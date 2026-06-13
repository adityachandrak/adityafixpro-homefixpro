import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Navbar } from '../components/Navbar';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { Star, MapPin, Phone, Mail, CheckCircle, Calendar, Clock } from 'lucide-react';
import API from '../api/api';

type ServiceDetails = {
  service_id: number;
  title: string;
  category: string;
  description: string;
  price: number | string;
  duration_minutes: number;
  company_name?: string;
  provider_user_name?: string;
  provider_description?: string;
  service_area?: string;
  experience_years?: number;
  average_rating?: number | string;
  total_reviews?: number;
};

export function ServiceDetailsPage() {
  const { id } = useParams();
  const [service, setService] = useState<ServiceDetails | null>(null);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await API.get(`/services/${id || 1}`);
        setService(response.data.service);
      } catch (error) {
        console.error('Failed to fetch service details', error);
      }
    };

    fetchService();
  }, [id]);

  const reviews = [
    { name: 'Sarah Johnson', rating: 5, comment: 'Excellent service! Very professional and quick.', date: '2 days ago', avatar: '👩' },
    { name: 'Michael Chen', rating: 5, comment: 'Best AC repair service I have used. Highly recommended!', date: '1 week ago', avatar: '👨' },
    { name: 'Emily Rodriguez', rating: 4, comment: 'Great work, arrived on time and fixed the issue.', date: '2 weeks ago', avatar: '👩‍💼' },
  ];

  const timeSlots = ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM'];
  const title = service?.title || 'AC Repair & Maintenance';
  const companyName = service?.company_name || service?.provider_user_name || 'TechCool Services';
  const providerLabel = service?.company_name && service?.provider_user_name
    ? `${service.company_name} · ${service.provider_user_name}`
    : companyName;
  const price = Number(service?.price || 1250);
  const rating = Number(service?.average_rating || 0);
  const totalReviews = service?.total_reviews || 0;
  const durationHours = Math.round(Number(service?.duration_minutes || 90) / 60 * 10) / 10;

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="floating-shapes"></div>
      <Navbar variant="landing" />

      <div className="pt-32 pb-20 px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <GlassCard className="p-0 overflow-hidden">
                <div className="h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-9xl">
                  🔧
                </div>
                <div className="p-4 flex gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center text-4xl">
                      🔧
                    </div>
                  ))}
                </div>
              </GlassCard>

              {/* Service Details */}
              <GlassCard className="p-8">
                <h1 className="text-4xl font-bold text-[var(--foreground)] mb-4">{title}</h1>
                <div className="flex items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="text-[var(--foreground)] font-medium text-lg">{rating.toFixed(1)}</span>
                    <span className="text-[var(--foreground-secondary)]">({totalReviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-[var(--foreground-secondary)]">
                    <MapPin className="w-5 h-5" />
                    {service?.service_area || 'Pune'}
                  </div>
                </div>

                <p className="text-[var(--foreground-secondary)] text-lg leading-relaxed mb-8">
                  {service?.description || 'Professional AC repair and maintenance service. Our certified technicians provide fast, reliable service for all types of air conditioning units.'}
                </p>

                <h3 className="text-[var(--foreground)] font-semibold text-xl mb-4">What's Included</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                  {[
                    'Complete AC inspection',
                    'Filter replacement',
                    'Refrigerant level check',
                    'Coil cleaning',
                    'Thermostat testing',
                    '30-day warranty',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[var(--success)]" />
                      <span className="text-[var(--foreground-secondary)]">{item}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>

              {/* Provider Card */}
              <GlassCard className="p-8">
                <h3 className="text-[var(--foreground)] font-semibold text-xl mb-6">About the Provider</h3>
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-4xl">
                    🔧
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[var(--foreground)] font-semibold text-lg mb-2">{providerLabel}</h4>
                    <p className="text-[var(--foreground-secondary)] mb-4">
                      {service?.provider_description || `Verified ${service?.category || 'home service'} provider with ${service?.experience_years || 5} years of experience.`}
                    </p>
                    <div className="flex gap-4">
                      <div className="glass px-4 py-2 rounded-xl">
                        <div className="text-[var(--foreground-secondary)] text-sm">Member since</div>
                        <div className="text-[var(--foreground)] font-semibold">2019</div>
                      </div>
                      <div className="glass px-4 py-2 rounded-xl">
                        <div className="text-[var(--foreground-secondary)] text-sm">Jobs completed</div>
                        <div className="text-[var(--foreground)] font-semibold">{totalReviews}</div>
                      </div>
                      <div className="glass px-4 py-2 rounded-xl">
                        <div className="text-[var(--foreground-secondary)] text-sm">Response time</div>
                        <div className="text-[var(--foreground)] font-semibold">&lt; 2 hours</div>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-6">
                      <GlassButton variant="outline" size="sm">
                        <Phone className="w-4 h-4" />
                        Call
                      </GlassButton>
                      <GlassButton variant="outline" size="sm">
                        <Mail className="w-4 h-4" />
                        Message
                      </GlassButton>
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Reviews */}
              <GlassCard className="p-8">
                <h3 className="text-[var(--foreground)] font-semibold text-xl mb-6">Customer Reviews</h3>
                <div className="space-y-6">
                  {reviews.map((review, i) => (
                    <div key={i} className="pb-6 border-b border-white/10 last:border-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-2xl">
                          {review.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-[var(--foreground)] font-medium">{review.name}</h4>
                            <span className="text-[var(--foreground-muted)] text-sm">{review.date}</span>
                          </div>
                          <div className="flex gap-1 mb-3">
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            ))}
                          </div>
                          <p className="text-[var(--foreground-secondary)]">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Right Column - Booking Card */}
            <div className="lg:col-span-1">
              <GlassCard className="p-8 sticky top-28">
                <div className="mb-6">
                  <div className="text-5xl font-bold text-[var(--foreground)] mb-2">₹{price.toFixed(0)}</div>
                  <p className="text-[var(--foreground-secondary)]">Base price • {durationHours} hours</p>
                </div>

                <div className="space-y-6 mb-8">
                  <div>
                    <label className="block text-[var(--foreground)] font-medium mb-3">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Select Date
                    </label>
                    <input
                      type="date"
                      className="w-full glass px-4 py-3 rounded-2xl text-[var(--foreground)]"
                    />
                  </div>

                  <div>
                    <label className="block text-[var(--foreground)] font-medium mb-3">
                      <Clock className="w-4 h-4 inline mr-2" />
                      Select Time
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          className="glass glass-hover px-4 py-3 rounded-xl text-[var(--foreground)] text-sm font-medium"
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-6 p-6 glass rounded-2xl">
                  <div className="flex justify-between text-[var(--foreground-secondary)]">
                    <span>Service Fee</span>
                    <span>₹{price.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-[var(--foreground-secondary)]">
                    <span>Platform Fee</span>
                    <span>₹0</span>
                  </div>
                  <div className="flex justify-between text-[var(--foreground-secondary)]">
                    <span>Tax</span>
                    <span>₹0</span>
                  </div>
                  <div className="h-px bg-white/20 my-3"></div>
                  <div className="flex justify-between text-[var(--foreground)] font-semibold text-lg">
                    <span>Total</span>
                    <span>₹{price.toFixed(0)}</span>
                  </div>
                </div>

                <Link to={`/booking/${service?.service_id || id || 1}`}>
                  <GlassButton variant="primary" size="lg" className="w-full mb-4">
                    Book Now
                  </GlassButton>
                </Link>

                <div className="text-center">
                  <div className="glass px-4 py-3 rounded-xl">
                    <CheckCircle className="w-5 h-5 text-[var(--success)] inline mr-2" />
                    <span className="text-[var(--foreground-secondary)] text-sm">100% Money Back Guarantee</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
