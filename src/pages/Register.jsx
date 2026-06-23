import React, { useEffect, useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import useStore from '../store/useStore';
import RegistrationForm from '../components/RegistrationForm';
import Lightfall from '../components/Lightfall';

const Orb = ({ style }) => (
  <div
    aria-hidden="true"
    style={{
      position: 'absolute',
      borderRadius: '50%',
      filter: 'blur(60px)',
      opacity: 0.5,
      ...style,
    }}
  />
);

const Register = () => {
  const { user, registeredUsers, loginUser } = useStore();
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(registeredUsers.length > 0);
  const [usernameInput, setUsernameInput] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));
  }, []);

  // Auto-redirect if session is active
  if (user && user.name) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    if (!usernameInput.trim()) {
      setLoginError('Please enter your username');
      return;
    }
    const success = loginUser(usernameInput.trim());
    if (success) {
      // The router guard will redirect to /categories if genres < 3, else directly to /dashboard!
      navigate('/dashboard');
    } else {
      setLoginError('Username not found. Please register or check spelling.');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: '#0A0F1E',
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 350ms ease, transform 350ms ease',
      }}
    >
      {/* Left decorative panel */}
      <div
        aria-hidden="true"
        style={{
          width: '40%',
          minWidth: '340px',
          position: 'relative',
          overflow: 'hidden',
          background:
            'linear-gradient(135deg, #0A0F1E 0%, #1E1B4B 40%, #0F172A 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px',
        }}
        className="register-left-panel"
      >
        {/* Animated Lightfall background */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <Lightfall
            colors={['#6366F1', '#14B8A6', '#8B5CF6']}
            backgroundColor="#0A0F1E"
            speed={0.6}
            streakCount={3}
            streakWidth={1.5}
            streakLength={1.5}
            glow={1.2}
            density={0.7}
            twinkle={1.2}
            zoom={2.5}
            backgroundGlow={0.4}
            opacity={1}
            mouseInteraction={true}
            mouseStrength={0.8}
            mouseRadius={1.5}
          />
        </div>

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #6366F1, #14B8A6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              margin: '0 auto 24px',
              boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
            }}
          >
            ✦
          </div>
          <h1
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
              fontWeight: 800,
              background: 'linear-gradient(135deg, #E2E8F0 0%, #A5B4FC 50%, #14B8A6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              lineHeight: 1.1,
              marginBottom: '16px',
            }}
          >
            SuperApp
          </h1>
          <p
            style={{
              color: 'rgba(226,232,240,0.6)',
              fontSize: '1rem',
              lineHeight: 1.6,
              maxWidth: '280px',
            }}
          >
            Your all-in-one hub for entertainment, news, and personal productivity.
          </p>

          <div
            style={{
              marginTop: '40px',
              display: 'flex',
              gap: '24px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            {['🎬 Entertainment', '🌤️ Weather', '📰 News', '⏱️ Timer'].map((f) => (
              <span
                key={f}
                style={{
                  fontSize: '0.85rem',
                  color: 'rgba(165,180,252,0.8)',
                  background: 'rgba(99,102,241,0.1)',
                  border: '1px solid rgba(99,102,241,0.2)',
                  borderRadius: '20px',
                  padding: '6px 14px',
                }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 24px',
        }}
      >
        <div
          className="glass-card"
          style={{
            width: '100%',
            maxWidth: '460px',
            padding: '40px',
          }}
        >
          {isLoginMode ? (
            /* Login Panel */
            <div>
              <div style={{ marginBottom: '32px' }}>
                <h2
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '1.75rem',
                    fontWeight: 700,
                    color: '#E2E8F0',
                    marginBottom: '8px',
                  }}
                >
                  Log In
                </h2>
                <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
                  Enter your username to access your dashboard.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} noValidate aria-label="Login form">
                <div style={{ marginBottom: '20px' }}>
                  <label
                    htmlFor="login-username"
                    style={{
                      display: 'block',
                      marginBottom: '8px',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: '#94A3B8',
                    }}
                  >
                    Username
                  </label>
                  <input
                    id="login-username"
                    type="text"
                    placeholder="Enter your username"
                    className="input-base"
                    style={loginError ? { borderColor: '#F43F5E', boxShadow: '0 0 0 3px rgba(244, 63, 94, 0.15)' } : {}}
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    aria-invalid={!!loginError}
                  />
                  {loginError && (
                    <p
                      style={{
                        marginTop: '8px',
                        fontSize: '0.8rem',
                        color: '#F43F5E',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                      role="alert"
                    >
                      ⚠ {loginError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', marginTop: '8px', marginBottom: '24px' }}
                  id="login-submit-btn"
                >
                  Log In →
                </button>
              </form>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px', textAlign: 'center' }}>
                <p style={{ fontSize: '0.85rem', color: '#64748B' }}>
                  New here?{' '}
                  <button
                    onClick={() => { setIsLoginMode(false); setLoginError(''); }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#6366F1',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      padding: 0,
                    }}
                  >
                    Create an account
                  </button>
                </p>
              </div>
            </div>
          ) : (
            /* Register Panel */
            <div>
              <div style={{ marginBottom: '32px' }}>
                <h2
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '1.75rem',
                    fontWeight: 700,
                    color: '#E2E8F0',
                    marginBottom: '8px',
                  }}
                >
                  Create your account
                </h2>
                <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
                  Fill in the details below to get started with SuperApp.
                </p>
              </div>

              <RegistrationForm />

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px', marginTop: '24px', textAlign: 'center' }}>
                <p style={{ fontSize: '0.85rem', color: '#64748B' }}>
                  Already registered?{' '}
                  <button
                    onClick={() => setIsLoginMode(true)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#6366F1',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      padding: 0,
                    }}
                  >
                    Log In here
                  </button>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .register-left-panel {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Register;
