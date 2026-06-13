import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { GlassCard } from '../components/GlassCard';
import { GlassInput } from '../components/GlassInput';
import { GlassButton } from '../components/GlassButton';
import { User, Briefcase, Mail, Lock, Phone, MapPin, Eye, EyeOff } from 'lucide-react';
import API from '../api/api';

export function SignupPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<'customer' | 'provider' | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [experience, setExperience] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpSuccess, setOtpSuccess] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpPreviewCode, setOtpPreviewCode] = useState('');
  const [isOtpLoading, setIsOtpLoading] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  const getSignupErrorMessage = (signupError: any) => {
    const validationErrors = signupError.response?.data?.errors;

    if (Array.isArray(validationErrors) && validationErrors.length > 0) {
      return validationErrors.map((item) => item.msg).join(' ');
    }

    if (signupError.response?.data?.message) {
      return signupError.response.data.message;
    }

    if (signupError.code === 'ERR_NETWORK') {
      return 'Cannot reach backend. Make sure the backend is running on http://localhost:5001.';
    }

    return signupError.message || 'Signup failed.';
  };

  const handleServiceToggle = (service: string) => {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service]
    );
  };

  const validateRole = () => {
    if (!role) {
      setError('Please select Customer or Service Provider.');
      return false;
    }

    setError('');
    return true;
  };

  const validateBasicInfo = () => {
    const fullName = `${firstName} ${lastName}`.trim();

    if (!fullName) {
      setError('Name is required.');
      return false;
    }

    if (!email.includes('@')) {
      setError('Valid email is required.');
      return false;
    }

    if (phone.replace(/\D/g, '').length < 10) {
      setError('Valid phone number is required.');
      return false;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return false;
    }

    if (password !== confirmPassword) {
      setError('Password and confirm password do not match.');
      return false;
    }

    setError('');
    return true;
  };

  const validateDetails = () => {
    if (role === 'customer' && (!streetAddress.trim() || !city.trim() || !zipCode.trim())) {
      setError('Customer address, city and pincode are required.');
      return false;
    }

    if (
      role === 'provider' &&
      (!businessName.trim() || selectedServices.length === 0 || !experience.trim())
    ) {
      setError('Provider business name, service category and experience are required.');
      return false;
    }

    setError('');
    return true;
  };

  const handleSendOtp = async () => {
    if (!validateRole() || !validateBasicInfo() || !validateDetails()) {
      return;
    }

    setError('');
    setOtpError('');
    setOtpSuccess('');
    setIsOtpLoading(true);

    try {
      const otpResponse = await API.post('/otp/send', { email, role });

      setOtpSuccess(`OTP sent to ${email}. Please enter the code below.`);
      setOtpPreviewCode(otpResponse.data?.data?.devCode || '');
      setStep(4);
    } catch (sendError: any) {
      const message = sendError?.response?.data?.message || sendError.message || 'Failed to send OTP.';
      setError(message);
    } finally {
      setIsOtpLoading(false);
    }
  };

  const handleSignup = async () => {
    const fullName = `${firstName} ${lastName}`.trim();
    const payload = {
      name: fullName,
      email,
      phone,
      password,
      role,
      company_name: businessName,
      skill_category: selectedServices.join(', '),
      experience_years: experience,
      service_area: city || [streetAddress, zipCode].filter(Boolean).join(', '),
    };

    const response = await API.post('/auth/signup', payload);
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    navigate(`/${response.data.user.role}/dashboard`);
  };

  const handleVerifyOtp = async () => {
    if (!otpCode || otpCode.length !== 6) {
      setOtpError('Enter the 6-digit OTP code.');
      return;
    }

    setOtpError('');
    setOtpSuccess('');
    setIsOtpLoading(true);

    try {
      await API.post('/otp/verify', {
        email,
        otp: otpCode,
      });

      setIsOtpVerified(true);
      setOtpSuccess('OTP verified successfully. Creating your account...');
      await handleSignup();
    } catch (verifyError: any) {
      const message = verifyError.response?.data?.message || getSignupErrorMessage(verifyError);
      setOtpError(message);
    } finally {
      setIsOtpLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!email) {
      setOtpError('Email is required to resend OTP.');
      return;
    }

    setOtpError('');
    setOtpSuccess('Resending OTP...');
    setIsOtpLoading(true);

    try {
      const response = await API.post('/otp/resend', {
        email,
        role,
      });

      setOtpSuccess(`OTP resent to ${email}.`);
      setOtpPreviewCode(response.data?.data?.devCode || '');
    } catch (resendError: any) {
      const message = resendError.response?.data?.message || resendError.message || 'Could not resend OTP.';
      setOtpError(message);
    } finally {
      setIsOtpLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-8 py-12 relative overflow-hidden">
      <div className="floating-shapes"></div>

      <Link
        to="/"
        className="absolute top-4 left-8 z-50 flex items-center gap-3"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center">
          <span className="text-[var(--primary-foreground)] font-bold text-xl">H</span>
        </div>
        <span className="text-2xl font-bold text-[var(--foreground)]">AdityaFixPro</span>
      </Link>

      <div className="w-full max-w-4xl relative z-10">
        {/* Progress Indicator */}
        <GlassCard className="p-6 mb-6">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    step >= num
                      ? 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-lg shadow-blue-500/30'
                      : 'glass text-[var(--foreground-muted)]'
                  }`}
                >
                  {num}
                </div>
                {num < 4 && (
                  <div
                    className={`flex-1 h-1 mx-2 rounded transition-all ${
                      step > num ? 'bg-[var(--primary)]' : 'bg-white/20'
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-3 text-sm">
            <span className={step >= 1 ? 'text-[var(--foreground)]' : 'text-[var(--foreground-muted)]'}>Choose Role</span>
            <span className={step >= 2 ? 'text-[var(--foreground)]' : 'text-[var(--foreground-muted)]'}>Basic Info</span>
            <span className={step >= 3 ? 'text-[var(--foreground)]' : 'text-[var(--foreground-muted)]'}>Details</span>
            <span className={step >= 4 ? 'text-[var(--foreground)]' : 'text-[var(--foreground-muted)]'}>Verify OTP</span>
          </div>
        </GlassCard>

        <GlassCard className="p-12">
          {/* Step 1: Choose Role */}
          {step === 1 && (
            <div>
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-2">Choose Your Role</h1>
                <p className="text-glass-secondary">Select how you want to use AdityaFixPro</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                  onClick={() => {
                    setRole('customer');
                    setError('');
                  }}
                  className={`p-8 glass glass-hover rounded-3xl text-left flex flex-col ${
                    role === 'customer' ? 'ring-2 ring-[var(--primary)]' : ''
                  }`}
                >
                  <div className="w-16 h-16 mb-6 rounded-2xl bg-[var(--primary)]/20 flex items-center justify-center glass-sphere flex-shrink-0">
                    <User className="w-8 h-8 text-[var(--primary)]" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Customer</h3>
                  <p className="text-glass-secondary mb-6">
                    Book trusted home services from verified professionals
                  </p>
                  <ul className="space-y-2 text-glass-muted text-sm">
                    <li>• Browse & book services instantly</li>
                    <li>• Track your bookings in real-time</li>
                    <li>• Rate & review service providers</li>
                  </ul>
                </button>

                <button
                  onClick={() => {
                    setRole('provider');
                    setError('');
                  }}
                  className={`p-8 glass glass-hover rounded-3xl text-left flex flex-col ${
                    role === 'provider' ? 'ring-2 ring-[var(--primary)]' : ''
                  }`}
                >
                  <div className="w-16 h-16 mb-6 rounded-2xl bg-[var(--accent)]/20 flex items-center justify-center glass-sphere flex-shrink-0">
                    <Briefcase className="w-8 h-8 text-[var(--accent)]" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Service Provider</h3>
                  <p className="text-glass-secondary mb-6">
                    Offer your services and grow your business
                  </p>
                  <ul className="space-y-2 text-glass-muted text-sm">
                    <li>• Get more customers instantly</li>
                    <li>• Manage jobs & earnings</li>
                    <li>• Build your reputation</li>
                  </ul>
                </button>

              </div>

              {error && (
                <p className="mt-6 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="mt-8 flex justify-end">
                <GlassButton
                  variant="primary"
                  size="lg"
                  onClick={() => {
                    if (validateRole()) {
                      setStep(2);
                    }
                  }}
                  type="button"
                  className="w-full md:w-auto"
                >
                  Continue
                </GlassButton>
              </div>
            </div>
          )}

          {/* Step 2: Basic Info */}
          {step === 2 && (
            <div>
              <div className="mb-8">
                <h1 className="text-4xl font-bold text-[var(--foreground)] mb-2">Basic Information</h1>
                <p className="text-[var(--foreground-secondary)]">Tell us about yourself</p>
              </div>

              <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <GlassInput
                    label="First Name"
                    placeholder="John"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                  />
                  <GlassInput
                    label="Last Name"
                    placeholder="Doe"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                  />
                </div>

                <div className="relative">
                  <Mail className="absolute left-4 top-11 w-5 h-5 text-[var(--foreground-muted)] z-10" />
                  <GlassInput
                    label="Email Address"
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="pl-12"
                  />
                </div>

                <div className="relative">
                  <Phone className="absolute left-4 top-11 w-5 h-5 text-[var(--foreground-muted)] z-10" />
                  <GlassInput
                    label="Phone Number"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="pl-12"
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-4 top-11 w-5 h-5 text-[var(--foreground-muted)] z-10" />
                  <GlassInput
                    label="Password"
                    type={isPasswordVisible ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="pl-12 pr-12"
                  />
                  <button
                    type="button"
                    aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
                    title={isPasswordVisible ? 'Hide password' : 'Show password'}
                    onClick={() => setIsPasswordVisible((visible) => !visible)}
                    className="absolute right-4 top-11 z-10 text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
                  >
                    {isPasswordVisible ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>

                <div className="relative">
                  <Lock className="absolute left-4 top-11 w-5 h-5 text-[var(--foreground-muted)] z-10" />
                  <GlassInput
                    label="Confirm Password"
                    type={isPasswordVisible ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    className="pl-12"
                  />
                </div>

                <div className="flex gap-4">
                  <GlassButton
                    variant="outline"
                    size="lg"
                    onClick={() => setStep(1)}
                    type="button"
                    className="flex-1"
                  >
                    Back
                  </GlassButton>
                  <GlassButton
                    variant="primary"
                    size="lg"
                    onClick={() => {
                      if (validateBasicInfo()) {
                        setStep(3);
                      }
                    }}
                    type="button"
                    className="flex-1"
                  >
                    Continue
                  </GlassButton>
                </div>

                {error && (
                  <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600">
                    {error}
                  </p>
                )}
              </form>
            </div>
          )}

          {/* Step 3: Additional Details */}
          {step === 3 && (
            <div>
              <div className="mb-8">
                <h1 className="text-4xl font-bold text-[var(--foreground)] mb-2">
                  {role === 'customer' ? 'Address Details' : 'Service Details'}
                </h1>
                <p className="text-[var(--foreground-secondary)]">
                  {role === 'customer'
                    ? 'Where do you need services?'
                    : 'What services do you offer?'}
                </p>
              </div>

              <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
                {role === 'customer' ? (
                  <>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-11 w-5 h-5 text-[var(--foreground-muted)] z-10" />
                      <GlassInput
                        label="Street Address"
                        placeholder="123 Main Street"
                        value={streetAddress}
                        onChange={(event) => setStreetAddress(event.target.value)}
                        className="pl-12"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <GlassInput
                        label="City"
                        placeholder="Bhilai"
                        value={city}
                        onChange={(event) => setCity(event.target.value)}
                      />
                      <GlassInput
                        label="Pincode"
                        placeholder="490001"
                        value={zipCode}
                        onChange={(event) => setZipCode(event.target.value)}
                      />
                    </div>
                    <GlassInput
                      label="State"
                      placeholder="Chhattisgarh"
                      value={stateName}
                      onChange={(event) => setStateName(event.target.value)}
                    />
                  </>
                ) : (
                  <>
                    <GlassInput
                      label="Business Name"
                      placeholder="Your Business Name"
                      value={businessName}
                      onChange={(event) => setBusinessName(event.target.value)}
                    />
                    <div>
                      <label className="block text-sm font-medium text-[var(--foreground)] mb-2">
                        Services Offered
                      </label>
                      <div className="glass rounded-2xl p-4 space-y-2">
                        {['AC Repair', 'Electrician', 'Plumbing', 'Cleaning', 'Painting'].map((service) => (
                          <label key={service} className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              className="w-4 h-4 rounded"
                              checked={selectedServices.includes(service)}
                              onChange={() => handleServiceToggle(service)}
                            />
                            <span className="text-[var(--foreground)]">{service}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <GlassInput
                      label="Years of Experience"
                      type="number"
                      placeholder="5"
                      value={experience}
                      onChange={(event) => setExperience(event.target.value)}
                    />
                    <GlassInput
                      label="Service Area"
                      placeholder="Bhilai"
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                    />
                    <div className="relative">
                      <MapPin className="absolute left-4 top-11 w-5 h-5 text-[var(--foreground-muted)] z-10" />
                      <GlassInput
                        label="Address"
                        placeholder="Provider business address"
                        value={streetAddress}
                        onChange={(event) => setStreetAddress(event.target.value)}
                        className="pl-12"
                      />
                    </div>
                  </>
                )}

                <div className="flex gap-4">
                  <GlassButton
                    variant="outline"
                    size="lg"
                    onClick={() => setStep(2)}
                    type="button"
                    className="flex-1"
                  >
                    Back
                  </GlassButton>
                  <GlassButton
                    variant="primary"
                    size="lg"
                    onClick={handleSendOtp}
                    type="button"
                    disabled={isOtpLoading}
                    className="flex-1"
                  >
                    Send OTP
                  </GlassButton>
                </div>

                {error && (
                  <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

              <p className="text-center text-[var(--foreground-secondary)] mt-6">
                Already have an account?{' '}
                <Link to="/login" className="text-[var(--primary)] font-medium hover:underline">
                  Sign In
                </Link>
              </p>
              </form>
            </div>
          )}

          {/* Step 4: OTP Verification */}
          {step === 4 && (
            <div>
              <div className="mb-8">
                <h1 className="text-4xl font-bold text-[var(--foreground)] mb-2">OTP Verification</h1>
                <p className="text-[var(--foreground-secondary)]">
                  Enter the 6-digit code sent to <strong>{email}</strong> to complete your signup.
                </p>
              </div>

              <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
                <GlassInput
                  label="OTP Code"
                  placeholder="123456"
                  value={otpCode}
                  onChange={(event) => setOtpCode(event.target.value)}
                  maxLength={6}
                />

                {otpPreviewCode && (
                  <p className="rounded-xl bg-blue-500/10 px-4 py-3 text-sm text-blue-700">
                    Dev OTP code: <strong>{otpPreviewCode}</strong>
                  </p>
                )}

                {otpSuccess && (
                  <p className="rounded-xl bg-green-500/10 px-4 py-3 text-sm text-green-700">
                    {isOtpVerified ? 'OTP verified successfully.' : otpSuccess}
                  </p>
                )}

                {otpError && (
                  <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600">
                    {otpError}
                  </p>
                )}

                <div className="flex gap-4">
                  <GlassButton
                    variant="outline"
                    size="lg"
                    onClick={() => setStep(3)}
                    type="button"
                    className="flex-1"
                  >
                    Back
                  </GlassButton>
                  <GlassButton
                    variant="primary"
                    size="lg"
                    onClick={handleVerifyOtp}
                    type="button"
                    disabled={isOtpLoading || otpCode.length !== 6}
                    className="flex-1"
                  >
                    Verify OTP
                  </GlassButton>
                </div>

                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={isOtpLoading}
                    className="text-sm font-medium text-[var(--primary)] hover:underline"
                  >
                    Resend OTP
                  </button>
                </div>
              </form>
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
