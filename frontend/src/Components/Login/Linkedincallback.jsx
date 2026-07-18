import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';

/* ════════════════════════════════════════════════════════════
   LinkedInCallback
   Save this file at:
     frontend/src/Components/Login/LinkedInCallback.jsx

   Add this route in App.jsx:
     import LinkedInCallback from './Components/Login/LinkedInCallback'
     <Route path="/auth/linkedin/callback" element={<LinkedInCallback />} />

   Flow:
   1. User clicks LinkedIn button on Login page
   2. Browser redirects to LinkedIn's authorization page
   3. User logs in with LinkedIn account
   4. LinkedIn redirects back here: /auth/linkedin/callback?code=AQ...
   5. This page POSTs the code to our backend
   6. Backend exchanges code → access token → user profile → JWT
   7. We store the JWT and navigate to /home
════════════════════════════════════════════════════════════ */

const Linkedincallback = () => {
  const navigate = useNavigate();
  const [status,  setStatus]  = useState('Connecting with LinkedIn…');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code   = params.get('code');
    const error  = params.get('error');

    // LinkedIn denied access or user cancelled
    if (error || !code) {
      setIsError(true);
      setStatus('LinkedIn sign-in was cancelled.');
      setTimeout(() => navigate('/login'), 2000);
      return;
    }

    // Exchange auth code for JWT via our backend
    API.post('/users/linkedin', { code })
      .then((res) => {
        if (res.data.success) {
          localStorage.setItem('token',        res.data.accessToken);
          localStorage.setItem('loggedInUser', JSON.stringify(res.data.user));
          setStatus('Login successful! Redirecting…');
          navigate('/home');
        } else {
          setIsError(true);
          setStatus(res.data.message || 'LinkedIn login failed. Redirecting…');
          setTimeout(() => navigate('/login'), 2000);
        }
      })
      .catch(() => {
        setIsError(true);
        setStatus('LinkedIn login failed. Redirecting…');
        setTimeout(() => navigate('/login'), 2000);
      });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div style={{
      display:        'flex',
      flexDirection:  'column',
      alignItems:     'center',
      justifyContent: 'center',
      height:         '100vh',
      background:     '#060608',
      fontFamily:     "'Outfit', system-ui, sans-serif",
      gap:            '1.4rem',
    }}>

      {/* Spinner */}
      {!isError && (
        <div style={{
          width:        '48px',
          height:       '48px',
          border:       '3px solid rgba(10,102,194,0.20)',
          borderTop:    '3px solid #0A66C2',
          borderRadius: '50%',
          animation:    'li-spin 0.75s linear infinite',
        }} />
      )}

      {/* LinkedIn logo mark */}
      <div style={{
        width:           '52px',
        height:          '52px',
        background:      isError ? '#ef4444' : '#0A66C2',
        borderRadius:    '12px',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        boxShadow:       `0 8px 24px ${isError ? 'rgba(239,68,68,0.30)' : 'rgba(10,102,194,0.35)'}`,
      }}>
        {isError ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        )}
      </div>

      <p style={{
        fontSize: '0.95rem',
        color:    isError ? '#fca5a5' : 'rgba(255,255,255,0.65)',
        margin:   0,
      }}>
        {status}
      </p>

      <style>{`@keyframes li-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Linkedincallback;