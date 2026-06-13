import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { GlassCard } from '../components/GlassCard';
import { GlassInput } from '../components/GlassInput';
import { GlassButton } from '../components/GlassButton';
import { Mail, Lock, Chrome, Eye, EyeOff } from 'lucide-react';
import API from '../api/api';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getEmailValidationMessage = () => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      return 'Please enter your email address.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return 'Please enter a valid email address, for example name@example.com.';
    }

    return '';
  };

  const handleLogin = async (loginRole: 'customer' | 'provider' | 'admin') => {
    setError('');
    const emailValidationMessage = getEmailValidationMessage();

    if (emailValidationMessage) {
      setError(emailValidationMessage);
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setIsSubmitting(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const response = await API.post('/auth/login', {
        email: normalizedEmail,
        password,
      });
      const user = response.data.user;

      if (user.role !== loginRole) {
        setError(`This account is not registered as ${loginRole}.`);
        return;
      }

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(user));
      if (user.role === 'admin') {
        navigate('/admin-dashboard');
        return;
      }

      navigate(`/${user.role}/dashboard`);
    } catch (loginError: any) {
      const responseMessage = loginError.response?.data?.message;
      const fieldMessage = loginError.response?.data?.errors?.[0]?.msg;
      setError(fieldMessage || responseMessage || 'Login failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-8 relative overflow-hidden">
      <div className="floating-shapes"></div>

      <Link
        to="/"
        className="absolute top-8 left-8 z-50 flex items-center gap-3"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center">
          <span className="text-[var(--primary-foreground)] font-bold text-xl">H</span>
        </div>
        <span className="text-2xl font-bold text-[var(--foreground)]">AdityaFixPro</span>
      </Link>

      <GlassCard className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden p-0 relative z-10">
        {/* Left Side - Image/Branding */}
        <div className="hidden lg:flex flex-col justify-center items-center p-12 bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-[var(--primary)] rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-[var(--accent)] rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10 text-center">
            <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center">
              <span className="text-[var(--primary-foreground)] font-bold text-4xl">H</span>
            </div>
            <h2 className="mb-4">Welcome Back!</h2>
            <p className="text-glass-secondary text-lg">
              Sign in to access your dashboard and manage your home services
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="p-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Sign In</h1>
            <p className="text-glass-secondary">Enter your credentials to continue</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-glass-muted z-10" />
              <GlassInput
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                inputMode="email"
                className="pl-12"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-glass-muted z-10" />
              <GlassInput
                type={isPasswordVisible ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                className="pl-12 pr-12"
              />
              <button
                type="button"
                aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
                title={isPasswordVisible ? 'Hide password' : 'Show password'}
                onClick={() => setIsPasswordVisible((visible) => !visible)}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-glass-muted hover:text-[var(--foreground)] transition-colors"
              >
                {isPasswordVisible ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            {error && (
              <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <span className="text-glass-secondary text-sm">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-[var(--primary)] text-sm hover:underline">
                Forgot Password?
              </Link>
            </div>

            <div className="space-y-3">
              <GlassButton
                type="button"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
                onClick={() => handleLogin('customer')}
              >
                Sign In as Customer
              </GlassButton>

              <GlassButton
                type="button"
                variant="secondary"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
                onClick={() => handleLogin('provider')}
              >
                Sign In as Provider
              </GlassButton>

              <GlassButton
                type="button"
                variant="outline"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
                onClick={() => handleLogin('admin')}
              >
                Sign In as Admin
              </GlassButton>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-black/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 text-glass-secondary glass">Or continue with</span>
              </div>
            </div>

            <GlassButton variant="secondary" size="lg" className="w-full">
              <Chrome className="w-5 h-5" />
              Sign in with Google
            </GlassButton>

            <p className="text-center text-glass-secondary">
              Don't have an account?{' '}
              <Link to="/signup" className="text-[var(--primary)] font-medium hover:underline">
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </GlassCard>
    </div>
  );
}
