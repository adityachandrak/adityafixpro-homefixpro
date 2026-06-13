import { Link } from 'react-router';
import { Navbar } from '../components/Navbar';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { Check, Star, Zap, Crown } from 'lucide-react';

export function PricingPage() {
  const plans = [
    {
      name: 'Basic',
      icon: Star,
      price: '₹0',
      period: 'Forever Free',
      description: 'Perfect for trying out our platform',
      features: [
        'Browse all services',
        'Book up to 5 services per month',
        'Basic customer support',
        'Service reviews',
        'Payment protection',
      ],
      notIncluded: [
        'Priority booking',
        'Loyalty rewards',
        'Premium support',
      ],
      buttonText: 'Get Started',
      buttonVariant: 'outline' as const,
      popular: false,
    },
    {
      name: 'Premium',
      icon: Zap,
      price: '₹299',
      period: 'per month',
      description: 'Most popular for regular users',
      features: [
        'Everything in Basic',
        'Unlimited service bookings',
        'Priority booking slots',
        '10% discount on all services',
        'Loyalty rewards program',
        '24/7 priority support',
        'Cancel anytime for free',
        'Extended warranty on repairs',
      ],
      notIncluded: [],
      buttonText: 'Start Free Trial',
      buttonVariant: 'primary' as const,
      popular: true,
    },
    {
      name: 'Enterprise',
      icon: Crown,
      price: '₹2,499',
      period: 'per month',
      description: 'For businesses and property managers',
      features: [
        'Everything in Premium',
        'Unlimited properties',
        'Dedicated account manager',
        '20% discount on all services',
        'Bulk booking management',
        'Custom invoicing',
        'Service agreements',
        'Priority emergency response',
        'Quarterly business reviews',
      ],
      notIncluded: [],
      buttonText: 'Contact Sales',
      buttonVariant: 'secondary' as const,
      popular: false,
    },
  ];

  const faqs = [
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period.',
    },
    {
      question: 'Do service prices include taxes?',
      answer: 'Service prices shown are base rates. Applicable GST and platform fees will be added at checkout.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept credit cards, debit cards, UPI, net banking, and digital wallets like PayPal and Apple Pay.',
    },
    {
      question: 'Is there a free trial available?',
      answer: 'Yes, Premium plan includes a 14-day free trial. No credit card required to start.',
    },
    {
      question: 'What happens if I am not satisfied?',
      answer: 'We offer a 100% money-back guarantee on all services. If you are not satisfied, we will refund your payment.',
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="floating-shapes"></div>
      <Navbar variant="landing" />

      <div className="pt-32 pb-20 px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-6xl font-bold text-[var(--foreground)] mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-[var(--foreground-secondary)] max-w-2xl mx-auto">
              Choose the perfect plan for your home service needs. All plans include our 100% satisfaction guarantee.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {plans.map((plan) => (
              <GlassCard
                key={plan.name}
                className={`p-8 relative ${
                  plan.popular ? 'ring-2 ring-[var(--primary)] scale-105' : ''
                }`}
                hover
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-[var(--primary)] text-[var(--primary-foreground)] rounded-full text-sm font-semibold shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="text-center mb-6">
                  <div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                      plan.popular
                        ? 'bg-[var(--primary)]/20'
                        : 'bg-[var(--foreground)]/10'
                    }`}
                  >
                    <plan.icon
                      className={`w-8 h-8 ${
                        plan.popular
                          ? 'text-[var(--primary)]'
                          : 'text-[var(--foreground)]'
                      }`}
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--foreground)] mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-[var(--foreground-secondary)] text-sm mb-6">
                    {plan.description}
                  </p>
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-[var(--foreground)]">
                      {plan.price}
                    </span>
                  </div>
                  <p className="text-[var(--foreground-secondary)]">{plan.period}</p>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" />
                      <span className="text-[var(--foreground-secondary)]">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 opacity-40">
                      <div className="w-5 h-5 flex-shrink-0 mt-0.5"></div>
                      <span className="text-[var(--foreground-secondary)] line-through">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <Link to="/signup" className="block">
                  <GlassButton
                    variant={plan.buttonVariant}
                    size="lg"
                    className="w-full"
                  >
                    {plan.buttonText}
                  </GlassButton>
                </Link>
              </GlassCard>
            ))}
          </div>

          {/* Service Provider Pricing */}
          <GlassCard className="p-12 mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[var(--foreground)] mb-4">
                For Service Providers
              </h2>
              <p className="text-xl text-[var(--foreground-secondary)]">
                Join our platform and grow your business
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-[var(--foreground)] mb-2">
                  12%
                </div>
                <p className="text-[var(--foreground-secondary)]">
                  Commission per booking
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[var(--foreground)] mb-2">
                  ₹0
                </div>
                <p className="text-[var(--foreground-secondary)]">
                  Registration & listing fees
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[var(--foreground)] mb-2">
                  24/7
                </div>
                <p className="text-[var(--foreground-secondary)]">
                  Support & assistance
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <Link to="/signup">
                <GlassButton variant="primary" size="lg">
                  Become a Provider
                </GlassButton>
              </Link>
            </div>
          </GlassCard>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-[var(--foreground)] text-center mb-12">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <GlassCard key={index} className="p-6" hover>
                  <h3 className="text-[var(--foreground)] font-semibold text-lg mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-[var(--foreground-secondary)]">{faq.answer}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-20">
            <h2 className="text-4xl font-bold text-[var(--foreground)] mb-6">
              Ready to get started?
            </h2>
            <p className="text-xl text-[var(--foreground-secondary)] mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust AdityaFixPro for their home service needs.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/signup">
                <GlassButton variant="primary" size="lg">
                  Start Free Trial
                </GlassButton>
              </Link>
              <Link to="/services">
                <GlassButton variant="outline" size="lg">
                  Browse Services
                </GlassButton>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
