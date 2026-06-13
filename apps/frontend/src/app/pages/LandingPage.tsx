import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Navbar } from '../components/Navbar';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import API from '../api/api';
import {
  Wind,
  Zap,
  Droplet,
  Sparkles,
  PaintBucket,
  Wrench,
  Star,
  Shield,
  Clock,
  Users,
  CheckCircle,
  TrendingUp
} from 'lucide-react';

type FeaturedService = {
  service_id: number;
  title: string;
  category?: string;
  description?: string;
  price: number | string;
  duration_minutes?: number;
  company_name?: string;
  average_rating?: number | string;
  total_reviews?: number;
};

export function LandingPage() {
  const [featuredServices, setFeaturedServices] = useState<FeaturedService[]>([]);
  const [isLoadingFeatured, setIsLoadingFeatured] = useState(true);

  const serviceCategories = [
    { icon: Wind, name: 'AC Repair', color: '#3B82F6' },
    { icon: Zap, name: 'Electrician', color: '#F59E0B' },
    { icon: Droplet, name: 'Plumbing', color: '#22C55E' },
    { icon: Sparkles, name: 'Cleaning', color: '#8B5CF6' },
    { icon: PaintBucket, name: 'Painting', color: '#EC4899' },
    { icon: Wrench, name: 'Appliance Repair', color: '#14B8A6' },
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Verified Professionals',
      description: 'All service providers are background-checked and certified',
    },
    {
      icon: Clock,
      title: 'Quick Booking',
      description: 'Book services in under 3 minutes with instant confirmation',
    },
    {
      icon: Star,
      title: 'Top Rated Services',
      description: 'Access to highly rated professionals with proven track records',
    },
    {
      icon: TrendingUp,
      title: 'Best Pricing',
      description: 'Transparent pricing with no hidden fees or surprises',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Homeowner',
      content: 'Absolutely fantastic service! The AC repair was done professionally and quickly. Highly recommend AdityaFixPro!',
      rating: 5,
      avatar: '👩',
    },
    {
      name: 'Michael Chen',
      role: 'Property Manager',
      content: 'I manage multiple properties and AdityaFixPro has become my go-to platform. Reliable and efficient every time.',
      rating: 5,
      avatar: '👨',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Small Business Owner',
      content: 'The quality of service providers on this platform is outstanding. Saved me so much time and hassle!',
      rating: 5,
      avatar: '👩‍💼',
    },
  ];

  const stats = [
    { value: '10,000+', label: 'Happy Customers' },
    { value: '5,000+', label: 'Verified Providers' },
    { value: '50,000+', label: 'Jobs Completed' },
    { value: '4.8★', label: 'Average Rating' },
  ];

  const faqs = [
    {
      question: 'How do I book a service?',
      answer: 'Simply browse our services, select what you need, choose a time slot, and confirm your booking. Its that easy!',
    },
    {
      question: 'Are the service providers verified?',
      answer: 'Yes, all our service providers undergo thorough background checks and verification processes.',
    },
    {
      question: 'What if Im not satisfied with the service?',
      answer: 'We offer a 100% satisfaction guarantee. If youre not happy, well make it right or provide a full refund.',
    },
    {
      question: 'How do payments work?',
      answer: 'Secure online payments are processed after service completion. We accept all major cards and digital wallets.',
    },
  ];

  useEffect(() => {
    const fetchFeaturedServices = async () => {
      try {
        const response = await API.get('/services');
        const demoSeedTitles = new Set([
          'AC Repair & Maintenance',
          'Home Cleaning',
          'Electrical Wiring',
          'Plumbing Service',
          'Plumbing Services',
        ]);
        const liveServices = (response.data.services || []).filter(
          (service: FeaturedService) => !demoSeedTitles.has(service.title)
        );

        setFeaturedServices(liveServices.slice(0, 4));
      } catch (error) {
        console.error('Failed to load featured services', error);
        setFeaturedServices([]);
      } finally {
        setIsLoadingFeatured(false);
      }
    };

    fetchFeaturedServices();
  }, []);

  const getServiceIcon = (category?: string) => {
    const normalizedCategory = category?.toLowerCase() || '';

    if (normalizedCategory.includes('clean')) return '✨';
    if (normalizedCategory.includes('electric')) return '⚡';
    if (normalizedCategory.includes('plumb')) return '💧';
    if (normalizedCategory.includes('paint')) return '🎨';
    if (normalizedCategory.includes('appliance')) return '🔩';
    return '🔧';
  };

  const getDuration = (minutes?: number) => {
    const durationMinutes = Number(minutes || 60);
    const hours = Math.round((durationMinutes / 60) * 10) / 10;

    return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="floating-shapes"></div>
      <Navbar variant="landing" />

      {/* Hero Section */}
      <section className="pt-28 sm:pt-32 pb-14 sm:pb-20 px-4 sm:px-8 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl leading-tight font-bold mb-5 sm:mb-6 bg-gradient-to-r from-[#1A1A1A] via-[#007AFF] to-[#5856D6] bg-clip-text text-transparent">
            Book Trusted Home Services
            <br />
            in Minutes
          </h1>
          <p className="text-lg sm:text-2xl text-[var(--foreground-secondary)] mb-8 sm:mb-12 max-w-3xl mx-auto">
            Connect with verified professionals for all your home needs. Fast, reliable, and affordable.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link to="/services" className="w-full sm:w-auto">
              <GlassButton variant="primary" size="lg" className="w-full sm:w-auto">
                Browse Services
              </GlassButton>
            </Link>
            <Link to="/signup" className="w-full sm:w-auto">
              <GlassButton variant="outline" size="lg" className="w-full sm:w-auto">
                Become a Provider
              </GlassButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-14 sm:py-20 px-4 sm:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center mb-12">Popular Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCategories.map((service) => (
              <Link key={service.name} to="/services">
                <GlassCard hover className="p-8 text-center">
                  <div
                    className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                    style={{ background: `${service.color}20` }}
                  >
                    <service.icon className="w-8 h-8" style={{ color: service.color }} />
                  </div>
                  <h3 className="text-[var(--foreground)] font-semibold">{service.name}</h3>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-14 sm:py-20 px-4 sm:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2>Featured Services</h2>
            <p className="text-[var(--foreground-secondary)] text-lg mt-4">Hand-picked top-rated services for you</p>
          </div>
          {isLoadingFeatured ? (
            <GlassCard className="p-8 text-center">
              <p className="text-[var(--foreground-secondary)]">Loading featured services...</p>
            </GlassCard>
          ) : featuredServices.length === 0 ? (
            <GlassCard className="p-8 sm:p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl glass-sphere flex items-center justify-center text-3xl">
                ✨
              </div>
              <h3 className="text-[var(--foreground)] font-semibold mb-3">No featured services yet</h3>
              <p className="text-[var(--foreground-secondary)] max-w-2xl mx-auto mb-6">
                Services have been cleared from the database. New services added by admin will appear here automatically.
              </p>
              <Link to="/services">
                <GlassButton variant="primary" size="md">
                  Browse Services
                </GlassButton>
              </Link>
            </GlassCard>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredServices.map((service) => (
                <Link key={service.service_id} to={`/services/${service.service_id}`}>
                  <GlassCard hover className="p-0 overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-6xl">
                      {getServiceIcon(service.category)}
                    </div>
                    <div className="p-6">
                      <h3 className="text-[var(--foreground)] font-semibold mb-2">{service.title}</h3>
                      <p className="text-[var(--foreground-secondary)] text-sm mb-3">
                        {service.company_name || 'Provider not assigned'}
                      </p>
                      <div className="flex items-center gap-2 mb-3">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-[var(--foreground)] font-medium">
                          {service.average_rating || 'New'}
                        </span>
                        {service.total_reviews ? (
                          <span className="text-[var(--foreground-muted)] text-sm">({service.total_reviews})</span>
                        ) : null}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-[var(--foreground)]">₹{Number(service.price).toFixed(0)}</span>
                        <span className="text-[var(--foreground-secondary)] text-sm">{getDuration(service.duration_minutes)}</span>
                      </div>
                    </div>
                  </GlassCard>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-14 sm:py-20 px-4 sm:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center mb-12">Why Choose AdityaFixPro</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <GlassCard key={benefit.title} className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[var(--primary)]/20 flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-[var(--primary)]" />
                </div>
                <h3 className="text-[var(--foreground)] font-semibold mb-3">{benefit.title}</h3>
                <p className="text-[var(--foreground-secondary)] text-sm">{benefit.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14 sm:py-20 px-4 sm:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <GlassCard key={testimonial.name} className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-[var(--foreground-secondary)] mb-6 italic">{testimonial.content}</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="text-[var(--foreground)] font-medium">{testimonial.name}</h4>
                    <p className="text-[var(--foreground-secondary)] text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-14 sm:py-20 px-4 sm:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <GlassCard className="p-6 sm:p-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-5xl font-bold text-[var(--foreground)] mb-2">{stat.value}</div>
                  <div className="text-[var(--foreground-secondary)]">{stat.label}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 sm:py-20 px-4 sm:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <GlassCard key={faq.question} className="p-6">
                <h3 className="text-[var(--foreground)] font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[var(--success)]" />
                  {faq.question}
                </h3>
                <p className="text-[var(--foreground-secondary)] pl-7">{faq.answer}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 sm:py-12 px-4 sm:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <GlassCard className="p-6 sm:p-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h4 className="text-[var(--foreground)] font-bold text-xl mb-4">AdityaFixPro</h4>
                <p className="text-[var(--foreground-secondary)] text-sm">Your trusted platform for home services</p>
              </div>
              <div>
                <h4 className="text-[var(--foreground)] font-semibold mb-4">Services</h4>
                <ul className="space-y-2 text-[var(--foreground-secondary)] text-sm">
                  <li>AC Repair</li>
                  <li>Electrician</li>
                  <li>Plumbing</li>
                  <li>Cleaning</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[var(--foreground)] font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-[var(--foreground-secondary)] text-sm">
                  <li>About Us</li>
                  <li>Careers</li>
                  <li>Contact</li>
                  <li>Blog</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[var(--foreground)] font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-[var(--foreground-secondary)] text-sm">
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                  <li>Cookie Policy</li>
                </ul>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-white/10 text-center text-[var(--foreground-secondary)] text-sm">
              © 2024 AdityaFixPro. All rights reserved.
            </div>
          </GlassCard>
        </div>
      </footer>
    </div>
  );
}
