import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import WeatherWidget from '../components/WeatherWidget';
import NewsWidget from '../components/NewsWidget';
import TimerWidget from '../components/TimerWidget';
import NotesWidget from '../components/NotesWidget';

const getInitials = (name) =>
  name.trim().split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);

/* ─── Glass widget card ─── */
const Widget = ({ children, style = {} }) => (
  <div
    className="glass-card"
    style={{ padding: '24px', height: '100%', borderRadius: '18px', ...style }}
  >
    {children}
  </div>
);

/* ─── Info row inside profile dropdown ─── */
const InfoRow = ({ icon, label, value }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: '10px',
      padding: '8px 10px',
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '10px',
      marginBottom: '6px',
    }}
  >
    <span style={{ fontSize: '0.95rem', flexShrink: 0, marginTop: '1px' }}>{icon}</span>
    <div>
      <p style={{ fontSize: '0.65rem', color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1px' }}>{label}</p>
      <p style={{ fontSize: '0.8rem', color: '#CBD5E1', wordBreak: 'break-all', lineHeight: 1.4 }}>{value}</p>
    </div>
  </div>
);

/* ════════════════════════════════════
   Dashboard
════════════════════════════════════ */
const Dashboard = () => {
  const { user, categories, logout } = useStore();
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const avatarBtnRef = useRef(null);

  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));
  }, []);

  /* Close dropdown on outside click */
  useEffect(() => {
    const handleClick = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        !avatarBtnRef.current.contains(e.target)
      ) {
        setProfileOpen(false);
      }
    };
    if (profileOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [profileOpen]);

  /* Close on Escape */
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') setProfileOpen(false); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const initials  = getInitials(user.name || 'U');
  const firstName = user.name?.split(' ')[0] || 'there';
  const hour      = new Date().getHours();
  const greeting  = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  /* Category icon map */
  const CAT_ICONS = { Action:'⚔️', Comedy:'😂', Drama:'🎭', Music:'🎵', Sports:'🏆', Thriller:'🔪', Fantasy:'🧙', Romance:'💫' };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0A0F1E',
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 350ms ease, transform 350ms ease',
      }}
    >
      {/* ══════════════ NAVBAR ══════════════ */}
      <nav
        style={{
          position: 'sticky', top: 0, zIndex: 200,
          background: 'rgba(10,15,30,0.9)',
          backdropFilter: 'blur(24px)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          padding: '0 28px', height: '62px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #6366F1, #14B8A6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem', fontWeight: 700, color: '#fff',
            boxShadow: '0 4px 14px rgba(99,102,241,0.35)',
          }}>✦</div>
          <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#E2E8F0' }}>
            SuperApp
          </span>
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', position: 'relative' }}>

          {/* Movies link */}
          <Link
            to="/movies"
            id="nav-movies-link"
            style={{
              color: '#A5B4FC', textDecoration: 'none', fontSize: '0.875rem',
              fontWeight: 500, padding: '7px 16px', borderRadius: '10px',
              background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
              transition: 'all 200ms ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.22)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; }}
          >
            🎬 Entertainment
          </Link>

          {/* ── Profile avatar button ── */}
          <button
            ref={avatarBtnRef}
            id="nav-profile-btn"
            onClick={() => setProfileOpen((p) => !p)}
            aria-haspopup="true"
            aria-expanded={profileOpen}
            aria-label="Open profile panel"
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: profileOpen ? 'rgba(99,102,241,0.18)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${profileOpen ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.1)'}`,
              borderRadius: '12px', padding: '5px 12px 5px 5px',
              cursor: 'pointer', transition: 'all 200ms ease',
            }}
            onMouseEnter={(e) => { if (!profileOpen) { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; } }}
            onMouseLeave={(e) => { if (!profileOpen) { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; } }}
          >
            {/* Avatar circle */}
            <div style={{
              width: '32px', height: '32px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366F1, #14B8A6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.78rem', fontWeight: 700, color: '#fff',
              flexShrink: 0, boxShadow: '0 2px 8px rgba(99,102,241,0.35)',
            }}>
              {initials}
            </div>
            <span style={{ color: '#E2E8F0', fontSize: '0.85rem', fontWeight: 500 }}>{firstName}</span>
            {/* Chevron */}
            <svg
              width="12" height="12" viewBox="0 0 12 12" fill="none"
              style={{ transition: 'transform 200ms ease', transform: profileOpen ? 'rotate(180deg)' : 'rotate(0deg)', marginLeft: '2px' }}
            >
              <path d="M2 4l4 4 4-4" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Logout */}
          <button
            id="nav-logout-btn"
            onClick={() => { logout(); navigate('/'); }}
            style={{
              padding: '7px 14px', fontSize: '0.82rem', fontWeight: 600,
              background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.25)',
              borderRadius: '10px', color: '#F43F5E', cursor: 'pointer', transition: 'all 200ms ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(244,63,94,0.18)'; e.currentTarget.style.borderColor = 'rgba(244,63,94,0.5)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(244,63,94,0.08)'; e.currentTarget.style.borderColor = 'rgba(244,63,94,0.25)'; }}
            aria-label="Logout"
          >
            🚪 Logout
          </button>

          {/* ══════════════════════════════════
              PROFILE DROPDOWN PANEL
          ══════════════════════════════════ */}
          <div
            ref={dropdownRef}
            role="dialog"
            aria-label="Profile panel"
            style={{
              position: 'absolute',
              top: 'calc(100% + 12px)',
              right: 0,
              width: '300px',
              background: 'rgba(15,23,42,0.97)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '18px',
              backdropFilter: 'blur(24px)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(99,102,241,0.1)',
              padding: '20px',
              zIndex: 300,
              /* Animate */
              opacity: profileOpen ? 1 : 0,
              transform: profileOpen ? 'translateY(0) scale(1)' : 'translateY(-10px) scale(0.97)',
              pointerEvents: profileOpen ? 'all' : 'none',
              transition: 'opacity 200ms ease, transform 200ms ease',
            }}
          >
            {/* Decorative gradient bar at top */}
            <div style={{
              position: 'absolute', top: 0, left: '20px', right: '20px', height: '2px',
              borderRadius: '2px',
              background: 'linear-gradient(90deg, #6366F1, #14B8A6)',
            }} />

            {/* Avatar + name */}
            <div style={{ textAlign: 'center', marginBottom: '18px' }}>
              <div style={{
                width: '64px', height: '64px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366F1, #14B8A6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem', fontWeight: 700, color: '#fff',
                margin: '8px auto 12px',
                boxShadow: '0 6px 24px rgba(99,102,241,0.4)',
                border: '2px solid rgba(99,102,241,0.35)',
              }}>
                {initials}
              </div>
              <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#E2E8F0', marginBottom: '2px' }}>
                {user.name}
              </p>
              <p style={{ color: '#6366F1', fontSize: '0.78rem', fontWeight: 600 }}>@{user.username}</p>
            </div>

            {/* Divider */}
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '14px 0 12px' }} />

            {/* Section: Contact */}
            <p style={{ fontSize: '0.65rem', color: '#475569', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
              Contact
            </p>
            <InfoRow icon="📧" label="Email" value={user.email} />
            <InfoRow icon="📱" label="Mobile" value={user.mobile} />

            {/* Divider */}
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '14px 0 12px' }} />

            {/* Section: Interests */}
            <p style={{ fontSize: '0.65rem', color: '#475569', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
              Interests
            </p>

            {categories.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                {categories.map((cat) => (
                  <span
                    key={cat}
                    style={{
                      background: 'rgba(99,102,241,0.15)',
                      border: '1px solid rgba(99,102,241,0.3)',
                      borderRadius: '20px', padding: '4px 10px',
                      fontSize: '0.75rem', color: '#A5B4FC', fontWeight: 600,
                    }}
                  >
                    {CAT_ICONS[cat] || '🎯'} {cat}
                  </span>
                ))}
              </div>
            ) : (
              <p style={{ color: '#475569', fontSize: '0.8rem', marginBottom: '14px' }}>No interests selected.</p>
            )}

            {/* Edit interests button */}
            <Link
              to="/categories"
              onClick={() => setProfileOpen(false)}
              style={{
                display: 'block', textAlign: 'center', padding: '9px',
                borderRadius: '10px', background: 'rgba(99,102,241,0.1)',
                border: '1px solid rgba(99,102,241,0.25)',
                color: '#A5B4FC', fontSize: '0.8rem', fontWeight: 600,
                textDecoration: 'none', transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.22)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; }}
            >
              ✏️ Edit Interests
            </Link>
          </div>
        </div>
      </nav>

      {/* ══════════════ MAIN CONTENT ══════════════ */}
      <main style={{ padding: '28px', maxWidth: '1400px', margin: '0 auto' }}>
        {/* Greeting */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1.65rem', fontWeight: 700, color: '#E2E8F0', marginBottom: '4px',
          }}>
            {greeting}, {firstName} 👋
          </h1>
          <p style={{ color: '#475569', fontSize: '0.875rem' }}>
            Here's your personalised dashboard for today.
          </p>
        </div>

        {/* 2 × 2 Widget grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '20px',
          }}
          className="widget-grid"
        >
          <Widget><WeatherWidget /></Widget>
          <Widget><NewsWidget /></Widget>
          <Widget><TimerWidget /></Widget>
          <Widget><NotesWidget /></Widget>
        </div>
      </main>

      <style>{`
        @media (max-width: 640px) {
          .widget-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
