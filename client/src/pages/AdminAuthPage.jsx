import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config/api';
import {
  Home,
  ShieldCheck,
  TrendingUp,
  Users,
  Settings,
  LogIn,
  UserPlus,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  KeyRound,
  CheckCircle2,
} from 'lucide-react';

const adminCapabilities = [
  {
    id: 'properties',
    title: 'Manage Properties',
    subtitle: 'Listings & Sales',
    icon: TrendingUp,
  },
  {
    id: 'requests',
    title: 'Handle User Requests',
    subtitle: '& Inquiries',
    icon: Users,
  },
  {
    id: 'settings',
    title: 'Control Website',
    subtitle: 'Settings',
    icon: Settings,
  },
];

const AdminAuthPage = ({ initialMode = 'signin' }) => {
  const navigate = useNavigate();
  const [mode, setMode] = useState(initialMode);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isErrorStatus, setIsErrorStatus] = useState(false);

  const [signInForm, setSignInForm] = useState({
    email: '',
    password: '',
  });

  const [signUpForm, setSignUpForm] = useState({
    fullName: '',
    email: '',
    accessCode: '',
    password: '',
    confirmPassword: '',
  });

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setStatusMessage('');
    setIsErrorStatus(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
    navigate(nextMode === 'signup' ? '/admin/signup' : '/admin/login', {
      replace: true,
    });
  };

  const handleSignInSubmit = (e) => {
    e.preventDefault();
    if (!signInForm.email.trim() || !signInForm.password.trim()) {
      setIsErrorStatus(true);
      setStatusMessage('Please enter your admin email and password.');
      return;
    }

    const login = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(signInForm),
        });
        const data = await response.json();

        if (!response.ok) {
          setIsErrorStatus(true);
          setStatusMessage(data.message || 'Unable to sign in.');
          return;
        }

        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('currentAdmin', JSON.stringify(data.admin));
        setIsErrorStatus(false);
        setStatusMessage(data.message);
        navigate('/admin/dashboard');
      } catch {
        setIsErrorStatus(true);
        setStatusMessage('Server is unavailable. Please try again.');
      }
    };

    login();
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    if (
      !signUpForm.fullName.trim() ||
      !signUpForm.email.trim() ||
      !signUpForm.accessCode.trim() ||
      !signUpForm.password
    ) {
      return;
    }
    if (signUpForm.password !== signUpForm.confirmPassword) {
      setIsErrorStatus(true);
      setStatusMessage('Password and Confirm Password do not match.');
      return;
    }

    const register = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(signUpForm),
        });
        const data = await response.json();

        if (!response.ok) {
          setIsErrorStatus(true);
          setStatusMessage(data.message || 'Unable to create admin account.');
          return;
        }

        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('currentAdmin', JSON.stringify(data.admin));
        setIsErrorStatus(false);
        setStatusMessage(data.message);
        navigate('/admin/dashboard');
      } catch {
        setIsErrorStatus(true);
        setStatusMessage('Server is unavailable. Please try again.');
      }
    };

    register();
  };

  const handleGoogleAdminAuth = () => {
    setIsErrorStatus(false);
    navigate('/admin/dashboard');
  };

  const isSignUp = mode === 'signup';

  return (
    <div className="relative min-h-[calc(100vh-80px)] w-full flex items-center justify-center px-4 sm:px-6 lg:px-10 py-8 sm:py-10 overflow-hidden bg-[#f7f4ec]">
      {/* Subtle Diagonal Warm Cream & Gold Geometric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-28 -left-24 w-[420px] h-[240px] bg-[#f1e7d2]/75 rotate-[-28deg]" />
        <div className="absolute top-1/3 -left-32 w-[480px] h-[220px] bg-[#efe2c6]/60 rotate-[-28deg]" />
        <div className="absolute -bottom-24 -right-24 w-[460px] h-[240px] bg-[#efe2c6]/70 rotate-[-28deg]" />
        <div className="absolute top-12 -right-28 w-[380px] h-[180px] bg-[#f5ecda]/80 rotate-[-28deg]" />
      </div>

      {/* Main Split Admin Auth Card */}
      <div className="relative z-10 w-full max-w-6xl rounded-[28px] bg-white shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-gray-200/80">
        
        {/* Left Dark Showcase Panel (6 cols) */}
        <div className="lg:col-span-6 relative min-h-[430px] sm:min-h-[520px] lg:min-h-[680px] flex flex-col justify-between p-6 sm:p-8 text-white overflow-hidden bg-[#10151f]">
          {/* Modern Luxury Property Photo */}
          <img
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80"
            alt="RealEstate Admin Panel Property Showcase"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1019]/92 via-[#0e1420]/70 to-[#0e1420]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d14]/95 via-transparent to-[#090d14]/75" />

          {/* Top Row: Brand + Admin Panel | Secure Access Badge */}
          <div className="relative z-10 flex items-start justify-between gap-3">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-11 h-11 rounded-xl border-2 border-[#E3B35C] bg-[#141923]/70 flex items-center justify-center shrink-0">
                <Home className="w-5 h-5 text-[#E3B35C]" />
              </div>
              <div>
                <p className="text-lg sm:text-xl font-extrabold tracking-tight leading-none">
                  Real<span className="text-[#E3B35C]">Estate</span>
                </p>
                <p className="text-[11px] font-medium text-white/80 mt-1">
                  Admin Panel
                </p>
              </div>
            </Link>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1814]/85 border border-[#E3B35C]/70 px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xs shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E3B35C]" />
              <span>Secure Access</span>
            </span>
          </div>

          {/* Middle Copy + 3 Admin Capability Rows */}
          <div className="relative z-10 my-auto pt-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {isSignUp ? (
                <>
                  Admin <span className="text-[#E3B35C]">Register</span>
                </>
              ) : (
                <>
                  Admin <span className="text-[#E3B35C]">Login</span>
                </>
              )}
            </h2>

            <p className="mt-2 text-xs sm:text-sm text-white/85 max-w-xs leading-relaxed">
              Manage properties, users and requests from here.
            </p>
            <span className="mt-3 block w-24 h-[3px] rounded-full bg-[#E3B35C]" />

            <div className="mt-6 space-y-3.5">
              {adminCapabilities.map((item) => {
                const IconComp = item.icon;
                return (
                  <div key={item.id} className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#241f14]/85 border border-[#E3B35C]/55 flex items-center justify-center shrink-0">
                      <IconComp className="w-4 h-4 text-[#E3B35C]" />
                    </div>
                    <div className="leading-snug">
                      <p className="text-xs sm:text-sm font-bold text-white">
                        {item.title}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-white/90">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom-Right Handwritten Tagline */}
          <div className="relative z-10 flex justify-end pt-4">
            <div className="text-right">
              <p className="font-serif italic text-base sm:text-lg text-white leading-tight drop-shadow-xs">
                Build Better <br />
                Manage Smarter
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
                    ? 'bg-[#F2A91E] text-white shadow-xs'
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
                    ? 'bg-[#F2A91E] text-white shadow-xs'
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
                {isSignUp ? 'Admin Sign Up' : 'Admin Sign In'}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-gray-600">
                {isSignUp
                  ? 'Register an authorized admin account to continue.'
                  : 'Welcome back! Please sign in to continue.'}
              </p>
            </div>

            {/* Status Message */}
            {statusMessage && (
              <div
                className={`mb-4 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold border ${
                  isErrorStatus
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : 'bg-amber-50 border-[#F2A91E]/40 text-gray-900'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      isErrorStatus ? 'text-red-600' : 'text-[#F2A91E]'
                    }`}
                  />
                  <span>{statusMessage}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setStatusMessage('')}
                  className="text-[11px] underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* ADMIN SIGN IN FORM */}
            {!isSignUp ? (
              <form onSubmit={handleSignInSubmit} className="space-y-3.5">
                {/* Email Address */}
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-800 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={signInForm.email}
                    onChange={(e) =>
                      setSignInForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#F2A91E] focus:outline-none"
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-800 fill-gray-800/15 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={signInForm.password}
                    onChange={(e) =>
                      setSignInForm((prev) => ({
                        ...prev,
                        password: e.target.value,
                      }))
                    }
                    placeholder="Password"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-11 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#F2A91E] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle Password Visibility"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-gray-950 cursor-pointer"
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
                      className="w-4 h-4 rounded border-gray-300 accent-[#F2A91E] cursor-pointer"
                    />
                    <span>Remember Me</span>
                  </label>

                  <Link
                    to="/contact"
                    className="font-semibold text-[#E59A1C] hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                {/* Sign In Submit Button */}
                <button
                  type="submit"
                  className="mt-1 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F2A91E] hover:bg-[#dc9510] text-white text-sm font-bold py-3 shadow-sm transition-colors cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </button>
              </form>
            ) : (
              /* ADMIN SIGN UP FORM */
              <form onSubmit={handleSignUpSubmit} className="space-y-3">
                {/* Full Name */}
                <div className="relative">
                  <User className="w-4 h-4 text-gray-800 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={signUpForm.fullName}
                    onChange={(e) =>
                      setSignUpForm((prev) => ({
                        ...prev,
                        fullName: e.target.value,
                      }))
                    }
                    placeholder="Admin Full Name"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#F2A91E] focus:outline-none"
                  />
                </div>

                {/* Work Email Address */}
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-800 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={signUpForm.email}
                    onChange={(e) =>
                      setSignUpForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="Admin Email Address"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#F2A91E] focus:outline-none"
                  />
                </div>

                {/* Admin Access Code */}
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-gray-800 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={signUpForm.accessCode}
                    onChange={(e) =>
                      setSignUpForm((prev) => ({
                        ...prev,
                        accessCode: e.target.value,
                      }))
                    }
                    placeholder="Admin Invite / Access Code"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#F2A91E] focus:outline-none"
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-800 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={signUpForm.password}
                    onChange={(e) =>
                      setSignUpForm((prev) => ({
                        ...prev,
                        password: e.target.value,
                      }))
                    }
                    placeholder="Password"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-11 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#F2A91E] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle Password Visibility"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-gray-950 cursor-pointer"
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
                  <Lock className="w-4 h-4 text-gray-800 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={signUpForm.confirmPassword}
                    onChange={(e) =>
                      setSignUpForm((prev) => ({
                        ...prev,
                        confirmPassword: e.target.value,
                      }))
                    }
                    placeholder="Confirm Password"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-11 pr-11 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#F2A91E] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label="Toggle Confirm Password Visibility"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-gray-950 cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Create Admin Account Button */}
                <button
                  type="submit"
                  className="mt-1 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F2A91E] hover:bg-[#dc9510] text-white text-sm font-bold py-3 shadow-sm transition-colors cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create Admin Account</span>
                </button>
              </form>
            )}

            {/* OR Divider */}
            <div className="my-5 flex items-center gap-3">
              <span className="flex-1 h-px bg-gray-200" />
              <span className="text-xs font-medium text-gray-500">OR</span>
              <span className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Continue with Google */}
            <button
              type="button"
              onClick={handleGoogleAdminAuth}
              className="w-full rounded-full border border-gray-200 bg-white hover:bg-gray-50 py-2.5 px-4 text-xs sm:text-sm font-bold text-gray-900 flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
            >
              <span className="text-base font-extrabold leading-none bg-gradient-to-tr from-[#4285F4] via-[#34A853] to-[#FBBC05] bg-clip-text text-transparent">
                G
              </span>
              <span>Continue with Google</span>
            </button>

            {/* Restricted Admin Notice */}
            <div className="mt-4 rounded-xl bg-[#F8F9FA] border border-gray-200/80 px-4 py-2.5 text-center">
              <p className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-gray-700">
                <ShieldCheck className="w-4 h-4 text-gray-900 shrink-0" />
                <span>Only authorized admins can access this panel.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAuthPage;