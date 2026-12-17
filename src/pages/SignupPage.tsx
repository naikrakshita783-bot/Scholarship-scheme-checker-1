import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Eye, EyeOff, RefreshCw, XCircle } from 'lucide-react';
import { getAllUsers, registerUser } from '../utils/storage';
import { validateSignupInput } from '../utils/validation';

const DEMO_OTP = '1234';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const redirectTimerRef = useRef<number | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [formError, setFormError] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [pendingUser, setPendingUser] = useState<{
    fullName: string;
    email: string;
    mobile: string;
    password: string;
  } | null>(null);

  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpSuccess, setOtpSuccess] = useState('');
  const [resendNotice, setResendNotice] = useState('');

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current !== null) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setOtpError('');
    setOtpSuccess('');
    setResendNotice('');

    const cleanMobile = mobile.replace(/\D/g, '').slice(0, 10);
    const validationErr = validateSignupInput({
      fullName,
      email,
      mobile: cleanMobile,
      password,
    });
    if (validationErr) {
      setFormError(validationErr);
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const alreadyExists = getAllUsers().some((u) => u.email === cleanEmail);
    if (alreadyExists) {
      setFormError('An account with this Email ID already exists. Please Login.');
      return;
    }

    setPendingUser({
      fullName: fullName.trim(),
      email: cleanEmail,
      mobile: cleanMobile,
      password,
    });
    setOtpStep(true);
    setOtpInput('');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingUser) return;

    setOtpError('');
    setOtpSuccess('');

    if (otpInput.trim() !== DEMO_OTP) {
      setOtpError('Wrong OTP');
      return;
    }

    try {
      registerUser(pendingUser);
      setOtpSuccess('Mobile Verified! Account Created!');
      redirectTimerRef.current = window.setTimeout(() => {
        navigate('/login', {
          replace: true,
          state: { message: 'Account Created! Please Login' },
        });
      }, 900);
    } catch (err) {
      setOtpError(err instanceof Error ? err.message : 'Unable to create account.');
    }
  };

  const handleResendOtp = () => {
    if (!pendingUser) return;
    setOtpInput('');
    setOtpError('');
    setResendNotice(`OTP resent to Mobile ${pendingUser.mobile}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <Link
            to="/login"
            className="text-lg font-bold tracking-tight text-blue-700 whitespace-nowrap shrink-0"
          >
            Scholarship Finder
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link
              to="/login"
              className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              Login
            </Link>
          </nav>
          <div className="shrink-0">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
          <h1 className="text-2xl font-bold text-slate-900">Create Account</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Sign up with 4 quick details. You will complete your profile after login.
          </p>

          {formError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm font-medium text-red-700"
            >
              <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleCreateAccount} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="signup-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name (min 3 chars)"
                className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Email ID
              </label>
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div>
              <label htmlFor="signup-mobile" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Mobile Number
              </label>
              <input
                id="signup-mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="10 digits starting with 6, 7, 8, or 9"
                className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
            >
              Create Account
            </button>
          </form>

          {otpStep && pendingUser && (
            <section
              aria-label="Mobile OTP Verification"
              className="mt-6 rounded-xl border border-blue-200 bg-blue-50/70 p-4"
            >
              <p className="text-sm font-semibold text-slate-900">
                OTP sent to Mobile <span className="font-mono">{pendingUser.mobile}</span>
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Demo OTP: <span className="font-mono font-semibold text-slate-900">1234</span>
              </p>

              {resendNotice && (
                <p className="mt-2 text-xs font-medium text-blue-700">{resendNotice}</p>
              )}

              <form onSubmit={handleVerifyOtp} className="mt-3 space-y-3">
                <div>
                  <label htmlFor="signup-otp" className="block text-xs font-semibold text-slate-700 mb-1">
                    Enter 6-digit OTP
                  </label>
                  <input
                    id="signup-otp"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter OTP"
                    className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-base tracking-widest text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={Boolean(otpSuccess)}
                    className="flex-1 min-h-[44px] rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60 transition-colors"
                  >
                    Verify OTP
                  </button>
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0 py-2 px-2"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Resend OTP
                  </button>
                </div>
              </form>

              {otpError && (
                <div
                  role="alert"
                  className="mt-3 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700"
                >
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>{otpError}</span>
                </div>
              )}

              {otpSuccess && (
                <div
                  role="status"
                  className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{otpSuccess}</span>
                </div>
              )}
            </section>
          )}

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-blue-700 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};
