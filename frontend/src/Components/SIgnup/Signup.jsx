import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../../services/api';
import './Signup.css';

import event2 from '../../assets/event2.webp';

/* ── SVG Eye icons (matches Login) ── */
const EyeOpen = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EyeClosed = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

/* ── Branded social icon wrappers (matches Login) ── */
const GoogleLogo = () => (
  <span className="su-social-icon-wrap google">
    <svg width="17" height="17" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  </span>
);

const AppleLogo = () => (
  <span className="su-social-icon-wrap apple">
    <svg width="17" height="17" viewBox="0 0 24 24" fill="#fff">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.14-2.19 1.28-2.17 3.8.03 3.02 2.65 4.03 2.68 4.04l-.06.24zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
  </span>
);

const LinkedInLogo = () => (
  <span className="su-social-icon-wrap linkedin">
    <svg width="17" height="17" viewBox="0 0 24 24" fill="#fff">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  </span>
);

const Signup = () => {
  const navigate = useNavigate();
  const [fullName,     setFullName]     = useState('');
  const [email,        setEmail]        = useState('');
  const [mobile_no,    setMobileNo]     = useState('');
  const [gender,       setGender]       = useState('male');
  const [password,     setPassword]     = useState('');
  const [error,        setError]        = useState('');
  const [loading,      setLoading]      = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [mounted,      setMounted]      = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const validateEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    if (!fullName || !email || !mobile_no || !gender || !password) {
      setError('All fields are required'); setLoading(false); return;
    }
    if (!validateEmail(email)) {
      setError('Enter a valid email address'); setLoading(false); return;
    }
    try {
      const response = await API.post('/users/register', { fullName, email, mobile_no, gender, password });
      if (!response.data.success) { setError(response.data.message); setLoading(false); return; }
      localStorage.setItem('token', response.data.accessToken);
      localStorage.setItem('loggedInUser', JSON.stringify(response.data.user));
      setLoading(false);
      navigate('/home');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className={`su-page ${mounted ? 'mounted' : ''}`}>

      {/* ── Full-bleed background image ── */}
      <div className="su-bg">
        <img src={event2} alt="Harmoni Events" className="su-bg-img" />
        <div className="su-bg-overlay" />
      </div>

      {/* ── Left: form panel ── */}
      <div className="su-left">

        {/* Brand */}
        <div className="su-brand">
          <div className="su-brand-logo-ring">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#080808" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9"/>
              <polyline points="9 12 11 14 15 10"/>
            </svg>
          </div>
          <div className="su-brand-text">
            <span className="su-brand-name">Harmoni</span>
            <span className="su-brand-sub">Event Management</span>
          </div>
        </div>

        {/* Form */}
        <div className="su-form-wrap">
          <h1 className="su-heading">Create Account</h1>
          <p className="su-desc">Join thousands of event professionals</p>

          <form onSubmit={handleSignup} noValidate className="su-form">

            {error && (
              <div className="su-error-banner" role="alert">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {error}
              </div>
            )}

            {/* Two-column row: Full Name + Mobile */}
            <div className="su-two-col">
              <div className="su-field">
                <label htmlFor="fullName" className="su-label">Full Name</label>
                <input
                  id="fullName" type="text" className="su-input"
                  placeholder="Your full name"
                  value={fullName} onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                />
              </div>
              <div className="su-field">
                <label htmlFor="mobile" className="su-label">Mobile</label>
                <input
                  id="mobile" type="tel" className="su-input"
                  placeholder="Mobile number"
                  value={mobile_no} onChange={(e) => setMobileNo(e.target.value)}
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="su-field">
              <label htmlFor="email" className="su-label">Email</label>
              <input
                id="email" type="email" className="su-input"
                placeholder="Enter your email"
                value={email} onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="su-field">
              <label htmlFor="gender" className="su-label">Gender</label>
              <select
                id="gender" className="su-input su-select"
                value={gender} onChange={(e) => setGender(e.target.value)}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div className="su-field">
              <label htmlFor="password" className="su-label">Password</label>
              <div className="su-pwd-wrap">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="su-input"
                  placeholder="Create a password"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button" className="su-toggle-pwd"
                  onClick={() => setShowPassword(v => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeClosed /> : <EyeOpen />}
                </button>
              </div>
            </div>

            <button type="submit" className="su-submit-btn" disabled={loading}>
              {loading ? (
                <span className="su-spinner-row">
                  <span className="su-spinner" />
                  Creating Account…
                </span>
              ) : 'Create Account'}
            </button>
          </form>

          <p className="su-login-text">
            Already have an account?{' '}
            <Link to="/login" className="su-login-link">Sign in</Link>
          </p>

          <div className="su-divider"><span>Or continue with</span></div>

          <div className="su-social-btns">
            <button type="button" className="su-social-btn" onClick={() => alert('Google signup coming soon!')}>
              <GoogleLogo />
              <span>Google</span>
            </button>
            <button type="button" className="su-social-btn" onClick={() => alert('Apple signup coming soon!')}>
              <AppleLogo />
              <span>Apple</span>
            </button>
            <button type="button" className="su-social-btn" onClick={() => alert('LinkedIn signup coming soon!')}>
              <LinkedInLogo />
              <span>LinkedIn</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Right: static info panel ── */}
      <div className="su-right">
        <div className="su-right-info">
          <span className="su-right-badge">✦ Harmoni Event Management</span>
          <h2 className="su-right-title">Your Events,<br />Perfected</h2>
          <p className="su-right-caption">Seamlessly plan, manage and deliver unforgettable experiences</p>
        </div>
      </div>

    </div>
  );
};

export default Signup;