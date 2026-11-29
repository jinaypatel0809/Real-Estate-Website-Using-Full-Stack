import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config/api';
import {
  Home,
  LogIn,
  UserPlus,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  ShieldCheck,
  Headphones,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const showcaseFeatures = [
  {
    id: 'explore',
    icon: Home,
    title: 'Explore',
    subtitle: 'Premium Properties',
  },
  {
    id: 'trusted',
    icon: ShieldCheck,
    title: 'Trusted &',
    subtitle: 'Secure Platform',
  },
  {
    id: 'support',
    icon: Headphones,
    title: '24/7',
    subtitle: 'Support',
  },
];

const AuthPage = ({ initialMode = 'signin' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState(initialMode);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    location.state?.registrationMessage || ''
  );

  const [signInData, setSignInData] = useState({
    email: location.state?.registeredEmail || '',
    password: '',
  });

  const [signUpData, setSignUpData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setStatusMessage('');
    setShowPassword(false);
    setShowConfirmPassword(false);
    navigate(nextMode === 'signup' ? '/signup' : '/login', { replace: true });
  };

  const handleSignInSubmit = (e) => {
    e.preventDefault();
    if (!signInData.email.trim() || !signInData.password.trim()) {
      setStatusMessage('Please enter your email and password.');
      return;
    }
    const login = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(signInData),
        });
        const data = await response.json();
        if (!response.ok) {
          setStatusMessage(data.message || 'Unable to sign in.');
          return;
        }
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        window.dispatchEvent(new Event('auth-state-changed'));
        setStatusMessage(data.message);
        const returnPath = location.state?.from;
        navigate(typeof returnPath === 'string' ? returnPath : '/');
      } catch {
        setStatusMessage('Server is unavailable. Please try again.');
      }
    };
    login();
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    if (!signUpData.fullName.trim() || !signUpData.email.trim() || !signUpData.password) {
      return;
    }
    if (signUpData.password !== signUpData.confirmPassword) {
      setStatusMessage('Password and Confirm Password do not match.');
      return;
    }
    const register = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(signUpData),
        });
        const data = await response.json();
        if (!response.ok) {
          setStatusMessage(data.message || 'Unable to create account.');
          return;
        }
        setSignInData({ email: data.user.email, password: '' });
        setStatusMessage('Account created successfully. Please sign in.');
        navigate('/login', {
          state: {
            registeredEmail: data.user.email,
            registrationMessage: 'Account created successfully. Please sign in.',
          },
        });
      } catch {
        setStatusMessage('Server is unavailable. Please try again.');
      }
    };
    register();
  };

  const handleSocialAuth = (provider) => {
    setStatusMessage(`Continuing with ${provider}...`);
  };

  const isSignUp = mode === 'signup';

  return (
    <div className="relative min-h-[calc(100vh-80px)] w-full flex items-center justify-center px-4 sm:px-6 lg:px-10 py-8 sm:py-10 overflow-hidden bg-[#1e242b]">
      {/* Blurred Ambient Background Layer */}
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
        alt="Ambient Real Estate Backdrop"
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45"
      />
      <div className="absolute inset-0 bg-[#12161c]/70" />

      {/* Main Split Auth Card */}
      <div className="relative z-10 w-full max-w-6xl rounded-[28px] bg-white shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-white/20">
        
        {/* Left Showcase Panel (6 cols) */}
        <div className="lg:col-span-6 relative min-h-[360px] sm:min-h-[440px] lg:min-h-[680px] flex flex-col justify-between p-6 sm:p-8 text-white overflow-hidden bg-[#121722]">
          {/* Modern Luxury Villa Photo */}
          <img
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80"
            alt="Luxury Dream Villa"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117]/95 via-[#111827]/45 to-[#0d1117]/80" />

          {/* Top Bar: Brand Logo + Handwritten Tagline */}
          <div className="relative z-10 flex items-start justify-between gap-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-xs border border-white/30 flex items-center justify-center">
                <Home className="w-5 h-5 text-[#E3B35C]" />
              </div>
              <div>
                <p className="text-lg sm:text-xl font-extrabold tracking-tight leading-none">
                  Real<span className="text-[#E3B35C]">Estate</span>
                </p>
                <p className="text-[11px] text-white/80 mt-0.5">
                  Find Your Dream Home
                </p>
              </div>
            </Link>

            <div className="text-right shrink-0">
              <p className="font-serif italic text-base sm:text-lg text-white leading-tight drop-shadow-xs">
                Dream Big... <br />
                Live Better...
              </p>
              <svg
                viewBox="0 0 120 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-24 sm:w-28 h-3 ml-auto mt-0.5"
              >
                <path
                  d="M4 11C38 3 82 2 116 9"
                  stroke="#E3B35C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Bottom Welcome Copy + 3 Feature Pills */}
          <div className="relative z-10 pt-10">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {isSignUp ? (
                <>
                  Join <span className="text-[#E3B35C]">Us Today!</span>
                </>
              ) : (
                <>
                  Welcome <span className="text-[#E3B35C]">Back!</span>
                </>
              )}
            </h2>

            <p className="mt-2.5 text-xs sm:text-sm text-white/85 max-w-md leading-relaxed">
              {isSignUp
                ? 'Create your account to save favourite properties, connect with sellers and get alerts.'
                : 'Sign in to your account and continue exploring the best properties.'}
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {showcaseFeatures.map((feat) => {
                const IconComp = feat.icon;
                return (
                  <div
                    key={feat.id}
                    className="rounded-xl bg-[#14181f]/80 backdrop-blur-md border border-white/15 px-3 py-2.5 flex items-center gap-2.5"
                  >
                    <IconComp className="w-5 h-5 text-[#E3B35C] shrink-0" />
                    <div className="min-w-0 leading-tight">
                      <p className="text-[11px] font-bold text-white truncate">
                        {feat.title}
                      </p>
                      <p className="text-[11px] font-semibold text-white/90 truncate">
                        {feat.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom-Left Gold Accent Curve */}
          <span className="pointer-events-none absolute -bottom-8 -left-8 w-40 h-16 rounded-full bg-[#E3B35C] rotate-[-12deg]" />
        </div>

        {/* Right Form Panel (6 cols) */}
        <div className="lg:col-span-6 bg-white px-6 py-8 sm:px-10 sm:py-10 flex flex-col justify-center">
          <div className="w-full max-w-md mx-auto">
            
            {/* Segmented Pill Switcher: Sign In | Sign Up */}
            <div className="rounded-full bg-[#F8F9FA] border border-gray-200/90 p-1 grid grid-cols-2 gap-1 mb-7">
              <button
                type="button"
                onClick={() => switchMode('signin')}
                className={`inline-flex items-center justify-center gap-2 rounded-full py-2.5 px-4 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  !isSignUp
                    ? 'bg-[#E59A1C] text-white shadow-xs'
                    : 'text-gray-800 hover:text-gray-950'
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </button>

              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`inline-flex items-center justify-center gap-2 rounded-full py-2.5 px-4 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isSignUp
                    ? 'bg-[#E59A1C] text-white shadow-xs'
                    : 'text-gray-800 hover:text-gray-950'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>Sign Up</span>
              </button>
            </div>

            {/* Heading & Subtitle */}
            <div className="text-center mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
                {isSignUp ? 'Sign Up' : 'Sign In'}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-gray-600">
                {isSignUp
                  ? 'Create a new account to find your dream property.'
                  : 'Welcome back! Please sign in to your account.'}
              </p>
            </div>

            {/* Feedback Banner */}
            {statusMessage && (
              <div className="mb-4 rounded-xl bg-amber-50 border border-[#E59A1C]/40 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-gray-900">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E59A1C] shrink-0" />
                  <span>{statusMessage}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setStatusMessage('')}
                  className="text-[11px] underline text-gray-700 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* SIGN IN FORM */}
            {!isSignUp ? (
              <form onSubmit={handleSignInSubmit} className="space-y-3.5">
                {/* Email Address */}
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-700 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={signInData.email}
                    onChange={(e) =>
                      setSignInData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#E59A1C] focus:outline-none"
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-700 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={signInData.password}
                    onChange={(e) =>
                      setSignInData((prev) => ({
                        ...prev,
                        password: e.target.value,
                      }))
                    }
                    placeholder="Password"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-11 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#E59A1C] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle Password Visibility"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900 cursor-pointer"
                  >
                    {showPassword ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Remember Me + Forgot Password */}
                <div className="flex items-center justify-between gap-2 pt-0.5 text-xs">
                  <label className="inline-flex items-center gap-2 text-gray-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 accent-[#E59A1C] cursor-pointer"
                    />
                    <span>Remember Me</span>
                  </label>

                  <Link
                    to="/contact"
                    className="font-semibold text-[#D68E13] hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                {/* Sign In Submit Button */}
                <button
                  type="submit"
                  className="mt-1 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E59A1C] hover:bg-[#cf8610] text-white text-sm font-bold py-3 shadow-sm transition-colors cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </button>
              </form>
            ) : (
              /* SIGN UP FORM */
              <form onSubmit={handleSignUpSubmit} className="space-y-3">
                {/* Full Name */}
                <div className="relative">
                  <User className="w-4 h-4 text-gray-700 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={signUpData.fullName}
                    onChange={(e) =>
                      setSignUpData((prev) => ({
                        ...prev,
                        fullName: e.target.value,
                      }))
                    }
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#E59A1C] focus:outline-none"
                  />
                </div>

                {/* Email Address */}
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-700 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={signUpData.email}
                    onChange={(e) =>
                      setSignUpData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#E59A1C] focus:outline-none"
                  />
                </div>

                {/* Phone Number */}
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-700 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="tel"
                    required
                    value={signUpData.phone}
                    onChange={(e) =>
                      setSignUpData((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="Phone Number"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#E59A1C] focus:outline-none"
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-700 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={signUpData.password}
                    onChange={(e) =>
                      setSignUpData((prev) => ({
                        ...prev,
                        password: e.target.value,
                      }))
                    }
                    placeholder="Password"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-11 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#E59A1C] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle Password Visibility"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900 cursor-pointer"
                  >
                    {showPassword ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Confirm Password */}
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-700 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={signUpData.confirmPassword}
                    onChange={(e) =>
                      setSignUpData((prev) => ({
                        ...prev,
                        confirmPassword: e.target.value,
                      }))
                    }
                    placeholder="Confirm Password"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-11 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#E59A1C] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label="Toggle Confirm Password Visibility"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900 cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Create Account Button */}
                <button
                  type="submit"
                  className="mt-1 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E59A1C] hover:bg-[#cf8610] text-white text-sm font-bold py-3 shadow-sm transition-colors cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account</span>
                </button>
              </form>
            )}

            {/* OR Divider */}
            <div className="my-5 flex items-center gap-3">
              <span className="flex-1 h-px bg-gray-200" />
              <span className="text-xs font-medium text-gray-500">OR</span>
              <span className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Social Auth Buttons */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => handleSocialAuth('Google')}
                className="w-full rounded-full border border-gray-200 bg-white hover:bg-gray-50 py-2.5 px-4 text-xs sm:text-sm font-bold text-gray-900 flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
              >
                <span className="text-base font-extrabold leading-none bg-gradient-to-tr from-[#4285F4] via-[#34A853] to-[#FBBC05] bg-clip-text text-transparent">
                  G
                </span>
                <span>Continue with Google</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialAuth('Apple')}
                className="w-full rounded-full border border-gray-200 bg-white hover:bg-gray-50 py-2.5 px-4 text-xs sm:text-sm font-bold text-gray-900 flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 text-gray-950"
                >
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                </svg>
                <span>Continue with Apple</span>
              </button>
            </div>

            {/* Footer Switch Link */}
            <div className="mt-6 text-center text-xs sm:text-sm text-gray-700">
              {!isSignUp ? (
                <p>
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="inline-flex items-center gap-1 font-extrabold text-[#E59A1C] hover:underline cursor-pointer"
                  >
                    <span>Sign Up</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signin')}
                    className="inline-flex items-center gap-1 font-extrabold text-[#E59A1C] hover:underline cursor-pointer"
                  >
                    <span>Sign In</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;