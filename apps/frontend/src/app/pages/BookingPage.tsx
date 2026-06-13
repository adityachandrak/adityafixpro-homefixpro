import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Navbar } from '../components/Navbar';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';
import { GlassInput } from '../components/GlassInput';
import { CheckCircle, Calendar, Clock, MapPin, CreditCard } from 'lucide-react';
import API from '../api/api';

type BookingService = {
  service_id: number;
  title: string;
  price: number | string;
  duration_minutes: number;
  company_name?: string;
  provider_user_name?: string;
};

export function BookingPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [step, setStep] = useState(1);
  const [service, setService] = useState<BookingService | null>(null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('14:00:00');
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = [
    { label: '9:00 AM', value: '09:00:00' },
    { label: '11:00 AM', value: '11:00:00' },
    { label: '1:00 PM', value: '13:00:00' },
    { label: '3:00 PM', value: '15:00:00' },
    { label: '5:00 PM', value: '17:00:00' },
    { label: '7:00 PM', value: '19:00:00' },
  ];
  const paymentMethods = [
    { label: 'Credit Card', value: 'credit_card' },
    { label: 'Debit Card', value: 'debit_card' },
    { label: 'PayPal', value: 'paypal' },
    { label: 'Apple Pay', value: 'apple_pay' },
  ];
  const serviceId = Number(id || 1);
  const price = Number(service?.price || 1250);
  const durationHours = Math.round(Number(service?.duration_minutes || 90) / 60 * 10) / 10;
  const selectedSlot = timeSlots.find((slot) => slot.value === bookingTime);
  const address = [streetAddress, city, zipCode].filter(Boolean).join(', ');

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await API.get(`/services/${serviceId}`);
        setService(response.data.service);
      } catch (fetchError) {
        console.error('Failed to fetch booking service', fetchError);
      }
    };

    fetchService();
  }, [serviceId]);

  const handleBooking = async () => {
    setError('');
    setIsSubmitting(true);

    try {
      const response = await API.post('/bookings', {
        service_id: serviceId,
        booking_date: bookingDate,
        booking_time: bookingTime,
        address,
        notes: `Customer: ${fullName}, Phone: ${phone}${notes ? `, Notes: ${notes}` : ''}`,
      });
      const bookingId = response.data.booking_id;
      const paymentResponse = await API.post('/payments/create-order', {
        booking_id: bookingId,
        payment_method: paymentMethod,
      });
      const transactionId = paymentResponse.data.order.transaction_id;

      await API.post('/payments/verify', {
        booking_id: bookingId,
        transaction_id: transactionId,
      });

      navigate(`/review/${bookingId}`);
    } catch (bookingError: any) {
      setError(bookingError.response?.data?.message || 'Booking failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="floating-shapes"></div>
      <Navbar variant="dashboard" />

      <div className="pt-24 sm:pt-32 pb-28 sm:pb-20 px-4 sm:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Progress Steps */}
          <GlassCard className="p-4 sm:p-8 mb-6 sm:mb-8 overflow-x-auto no-scrollbar">
            <div className="flex min-w-max sm:min-w-0 items-center justify-between max-w-4xl mx-auto">
              {[
                { num: 1, label: 'Service', icon: CheckCircle },
                { num: 2, label: 'Date', icon: Calendar },
                { num: 3, label: 'Time', icon: Clock },
                { num: 4, label: 'Address', icon: MapPin },
                { num: 5, label: 'Payment', icon: CreditCard },
              ].map((item, i) => (
                <div key={item.num} className="flex min-w-[4.5rem] sm:min-w-0 items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-11 h-11 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center font-semibold transition-all mb-2 ${
                        step >= item.num
                          ? 'bg-[var(--primary)] text-[var(--foreground)] shadow-lg shadow-blue-500/30'
                          : 'glass text-[var(--foreground-muted)]'
                      }`}
                    >
                      <item.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className={`text-xs sm:text-sm ${step >= item.num ? 'text-[var(--foreground)]' : 'text-[var(--foreground-muted)]'}`}>
                      {item.label}
                    </span>
                  </div>
                  {i < 4 && (
                    <div
                      className={`w-7 sm:w-auto sm:flex-1 h-1 mx-2 sm:mx-4 rounded transition-all ${
                        step > item.num ? 'bg-[var(--primary)]' : 'bg-white/20'
                      }`}
                    ></div>
                  )}
                </div>
              ))}
            </div>
          </GlassCard>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <GlassCard className="p-5 sm:p-8">
                {step === 1 && (
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-6">Confirm Service</h2>
                    <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 p-5 sm:p-6 glass rounded-2xl text-center sm:text-left">
                      <div className="w-20 h-20 shrink-0 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-4xl">
                        🔧
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[var(--foreground)] font-semibold text-xl mb-2">{service?.title || 'AC Repair & Maintenance'}</h3>
                        <p className="text-[var(--foreground-secondary)]">
                          {service?.company_name || service?.provider_user_name || 'TechCool Services'}
                          {service?.company_name && service?.provider_user_name ? ` · ${service.provider_user_name}` : ''}
                        </p>
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-4 mt-3 text-[var(--foreground-secondary)]">
                          <span>Duration: {durationHours} hours</span>
                          <span className="hidden sm:inline">•</span>
                          <span className="text-[var(--foreground)] font-semibold">₹{price.toFixed(0)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-6">Select Date</h2>
                    <input
                      type="date"
                      className="w-full glass px-6 py-4 rounded-2xl text-[var(--foreground)] text-lg"
                      min={new Date().toISOString().split('T')[0]}
                      value={bookingDate}
                      onChange={(event) => setBookingDate(event.target.value)}
                    />
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-6">Select Time Slot</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot.value}
                          type="button"
                          onClick={() => setBookingTime(slot.value)}
                          className={`glass glass-hover px-5 sm:px-6 py-4 rounded-2xl text-[var(--foreground)] font-medium text-base sm:text-lg ${bookingTime === slot.value ? 'ring-2 ring-[var(--primary)]' : ''}`}
                        >
                          {slot.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-6">Service Address</h2>
                    <form className="space-y-6">
                      <GlassInput
                        label="Full Name"
                        placeholder="Aditya Kumar"
                        value={fullName}
                        onChange={(event) => setFullName(event.target.value)}
                      />
                      <GlassInput
                        label="Phone Number"
                        placeholder="9876543210"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                      />
                      <GlassInput
                        label="Street Address"
                        placeholder="123 Main Street"
                        value={streetAddress}
                        onChange={(event) => setStreetAddress(event.target.value)}
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <GlassInput
                          label="City"
                          placeholder="Bhilai"
                          value={city}
                          onChange={(event) => setCity(event.target.value)}
                        />
                        <GlassInput
                          label="Zip Code"
                          placeholder="490001"
                          value={zipCode}
                          onChange={(event) => setZipCode(event.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--foreground)] mb-2">
                          Special Instructions (Optional)
                        </label>
                        <textarea
                          rows={4}
                          className="w-full px-4 py-3 rounded-2xl glass text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-all"
                          placeholder="Any specific instructions for the service provider..."
                          value={notes}
                          onChange={(event) => setNotes(event.target.value)}
                        ></textarea>
                      </div>
                    </form>
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-6">Payment Method</h2>
                    <div className="space-y-4 mb-6">
                      {paymentMethods.map((method) => {
                        const isSelected = paymentMethod === method.value;

                        return (
                          <button
                            key={method.value}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setPaymentMethod(method.value)}
                            className={`w-full p-5 sm:p-6 rounded-2xl text-left flex items-center justify-between border transition-all duration-200 ${
                              isSelected
                                ? 'border-emerald-500 bg-emerald-50/95 text-emerald-950 shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-400/35'
                                : 'glass glass-hover border-transparent text-[var(--foreground)]'
                            }`}
                          >
                            <span className="font-medium">{method.label}</span>
                            <span
                              className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                                isSelected
                                  ? 'border-emerald-500 bg-emerald-500 text-white'
                                  : 'border-white/30'
                              }`}
                            >
                              {isSelected && <CheckCircle className="w-4 h-4" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-4">
                      <GlassInput label="Card Number" placeholder="1234 5678 9012 3456" />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <GlassInput label="Expiry Date" placeholder="MM/YY" />
                        <GlassInput label="CVV" placeholder="123" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8">
                  {error && (
                    <p className="w-full rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600">
                      {error}
                    </p>
                  )}
                  {step > 1 && (
                    <GlassButton
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => setStep(step - 1)}
                      className="w-full sm:flex-1"
                    >
                      Back
                    </GlassButton>
                  )}
                  {step < 5 ? (
                    <GlassButton
                      type="button"
                      variant="primary"
                      size="lg"
                      onClick={() => setStep(step + 1)}
                      className="w-full sm:flex-1"
                    >
                      Continue
                    </GlassButton>
                  ) : (
                    <GlassButton
                      type="button"
                      variant="primary"
                      size="lg"
                      className="w-full sm:flex-1"
                      disabled={isSubmitting}
                      onClick={handleBooking}
                    >
                      Confirm & Pay ₹{price.toFixed(0)}
                    </GlassButton>
                  )}
                </div>
              </GlassCard>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <GlassCard className="p-5 sm:p-6 lg:sticky lg:top-28">
                <h3 className="text-[var(--foreground)] font-semibold text-xl mb-6">Booking Summary</h3>

                <div className="space-y-4 mb-6">
                  <div className="pb-4 border-b border-white/10">
                    <p className="text-[var(--foreground-secondary)] text-sm mb-1">Service</p>
                    <p className="text-[var(--foreground)] font-medium">{service?.title || 'AC Repair & Maintenance'}</p>
                  </div>

                  {step >= 2 && (
                    <div className="pb-4 border-b border-white/10">
                      <p className="text-[var(--foreground-secondary)] text-sm mb-1">Date</p>
                      <p className="text-[var(--foreground)] font-medium">{bookingDate || 'Select a date'}</p>
                    </div>
                  )}

                  {step >= 3 && (
                    <div className="pb-4 border-b border-white/10">
                      <p className="text-[var(--foreground-secondary)] text-sm mb-1">Time</p>
                      <p className="text-[var(--foreground)] font-medium">{selectedSlot?.label || 'Select a time'}</p>
                    </div>
                  )}

                  {step >= 4 && (
                    <div className="pb-4 border-b border-white/10">
                      <p className="text-[var(--foreground-secondary)] text-sm mb-1">Address</p>
                      <p className="text-[var(--foreground)] font-medium">{address || 'Add service address'}</p>
                    </div>
                  )}
                </div>

                <div className="space-y-3 mb-6">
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
                  <div className="flex justify-between text-[var(--foreground)] font-semibold text-xl">
                    <span>Total</span>
                    <span>₹{price.toFixed(0)}</span>
                  </div>
                </div>

                <div className="glass px-4 py-3 rounded-xl">
                  <CheckCircle className="w-5 h-5 text-[var(--success)] inline mr-2" />
                  <span className="text-[var(--foreground-secondary)] text-sm">100% Money Back Guarantee</span>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
