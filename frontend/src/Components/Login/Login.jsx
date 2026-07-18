import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../../services/api';
import './Login.css';

import event1 from '../../assets/event1.jpg';
import event2 from '../../assets/event2.webp';
import event3 from '../../assets/event3.jpg';
import event4 from '../../assets/event4.webp';
import event5 from '../../assets/event5.webp';
import event6 from '../../assets/event6.jpg';

import banner from '../../assets/logo.png';

const slides = [
  { img: event1, label: 'Cricket League', caption: 'Host thrilling sports tournaments with ease' },
  { img: event2, label: 'Celebrations', caption: 'Make every celebration truly unforgettable' },
  { img: event3, label: 'Christmas Events', caption: 'Bring festive magic to life seamlessly' },
  { img: event4, label: 'Food Festivals', caption: 'Organise vibrant food zones & culinary events' },
  { img: event5, label: 'Garba Night', caption: 'Plan cultural nights with traditional elegance' },
  { img: event6, label: 'Concerts & Parties', caption: 'Deliver electrifying live experiences at scale' },
];

const EyeOpen = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeClosed = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const LoginForm = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState('next');
  const [animating, setAnimating] = useState(false);

  const canvasRef = useRef(null);
  const [mounted] = useState(true);

  useEffect(() => {

    const timer = setInterval(() => {

      setDirection('next');
      setAnimating(true);
      setTimeout(() => {
        setCurrent((p) => (p + 1) % slides.length);
        setAnimating(false);
      }, 600);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let raf;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    const pts = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      o: Math.random() * 0.32 + 0.08,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250,204,21,${p.o})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });
      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const goTo = (idx) => {
    if (idx === current || animating) return;
    setDirection(idx > current ? 'next' : 'prev');
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 600);
  };

  const handleLoginSuccess = (data) => {
    localStorage.setItem('token', data.accessToken);
    localStorage.setItem('loggedInUser', JSON.stringify(data.user));
    navigate('/home');
  };

  const validateEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    if (!validateEmail(email)) {
      setError('Enter a valid email address');
      return;
    }
    if (!password.trim()) {
      setError('Password is required');
      return;
    }

    setLoading(true);
    try {
      const res = await API.post('/users/login', { email, password });
      if (!res.data.success) {
        setError(res.data.message);
        setLoading(false);
        return;
      }
      handleLoginSuccess(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
      setLoading(false);
    }
  };

  const handleGoogleClick = () => {
    window.open('https://www.google.com', '_blank', 'noopener,noreferrer');
  };

  const handleAppleLogin = () => {
    window.open('https://www.apple.com', '_blank', 'noopener,noreferrer');
  };

  const handleLinkedInLogin = () => {
    window.open('https://www.linkedin.com', '_blank', 'noopener,noreferrer');
  };

  const { img, label: slideLabel, caption } = slides[current];

  return (
    <div className={`lp-root ${mounted ? 'lp-mounted' : ''}`}>
      <div className="lp-bg">
        <div className={`lp-bg-img-wrap ${animating ? `lp-exit-${direction}` : 'lp-enter'}`}>
          <img src={img} alt={slideLabel} className="lp-bg-img" />
        </div>
        <div className="lp-bg-overlay" />
        <canvas ref={canvasRef} className="lp-particles" />
      </div>

      <div className="lp-panel">
        <div className="lp-card">
          <div className="lp-brand">
            <div className="lp-brand-icon" aria-hidden="true">
              <img
                src={banner}
                alt="Harmoni Logo"
                style={{ width: 22, height: 22, objectFit: 'contain', display: 'block' }}
              />
            </div>
            <div style={{ display: 'none' }} />

          </div>

          <div className="lp-heading-block">
            <h1 className="lp-heading">
              Welcome<br />Back<span className="lp-heading-dot">.</span>
            </h1>
            <p className="lp-subheading">Sign in to your account to continue</p>
          </div>

          {error && (
            <div className="lp-error" role="alert">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ flexShrink: 0, marginTop: 1 }}
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} noValidate className="lp-form">
            <div className="lp-field">
              <label htmlFor="lp-email" className="lp-label">Email Address</label>
              <div className="lp-input-wrap">
                <svg
                  className="lp-field-icon"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <input
                  id="lp-email"
                  type="email"
                  className="lp-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="lp-field">
              <div className="lp-label-row">
                <label htmlFor="lp-password" className="lp-label">Password</label>
                <Link to="/forgot-password" className="lp-forgot">Forgot password?</Link>
              </div>
              <div className="lp-input-wrap">
                <svg
                  className="lp-field-icon"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                  id="lp-password"
                  type={showPwd ? 'text' : 'password'}
                  className="lp-input lp-input-pwd"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="lp-eye-btn"
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                >
                  {showPwd ? <EyeClosed /> : <EyeOpen />}
                </button>
              </div>
            </div>

            <button type="submit" className="lp-submit" disabled={loading}>
              {loading ? (
                <span className="lp-spinner-row"><span className="lp-spinner" /> Signing in…</span>
              ) : (
                <span className="lp-submit-inner">
                  Sign In
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              )}
            </button>
          </form>

          <div className="lp-divider">
            <span className="lp-divider-line" />
            <span className="lp-divider-text">or continue with</span>
            <span className="lp-divider-line" />
          </div>

          <div className="lp-social-grid">
            <button type="button" className="lp-social-btn lp-social-google" onClick={handleGoogleClick}>
              <span className="lp-social-label">Google</span>
            </button>

            <button type="button" className="lp-social-btn lp-social-apple" onClick={handleAppleLogin}>
              <span className="lp-social-label">Apple</span>
            </button>

            <button type="button" className="lp-social-btn lp-social-linkedin" onClick={handleLinkedInLogin}>
              <span className="lp-social-label">LinkedIn</span>
            </button>
          </div>

          <p className="lp-signup">
            Don't have an account?{' '}
            <Link to="/signup" className="lp-signup-link">Create one</Link>
          </p>
        </div>
      </div>

      <div className="lp-showcase">
        <div className="lp-showcase-inner">
          <span className="lp-badge">✦ Harmoni Platform</span>
          <h2 className={`lp-slide-title ${animating ? 'lp-title-exit' : 'lp-title-enter'}`}>{slideLabel}</h2>
          <p className={`lp-slide-caption ${animating ? 'lp-caption-exit' : 'lp-caption-enter'}`}>{caption}</p>
          <div className="lp-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`lp-dot ${i === current ? 'lp-dot-active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <p className="lp-counter">
            <span className="lp-counter-cur">{String(current + 1).padStart(2, '0')}</span>
            <span className="lp-counter-sep"> / </span>
            <span className="lp-counter-total">{String(slides.length).padStart(2, '0')}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;

