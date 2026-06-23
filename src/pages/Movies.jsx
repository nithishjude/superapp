import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { searchMovies } from '../services/movieApi';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';

const CATEGORY_KEYWORDS = {
  Action: 'action',
  Comedy: 'comedy',
  Drama: 'drama',
  Music: 'music',
  Sports: 'sport',
  Thriller: 'thriller',
  Fantasy: 'fantasy',
  Romance: 'romance',
};

const SkeletonCard = () => (
  <div
    className="skeleton"
    style={{ width: '100%', aspectRatio: '2/3', borderRadius: '12px' }}
  />
);

const Movies = () => {
  const { user, categories, logout } = useStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(categories[0] || '');
  const [movieCache, setMovieCache] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [mounted, setMounted] = useState(false);


  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));
  }, []);

  const loadMovies = useCallback(
    async (category, forceReload = false) => {
      if (movieCache[category] && !forceReload) return;
      setLoading(true);
      setError(null);
      try {
        const keyword = CATEGORY_KEYWORDS[category] || category.toLowerCase();
        const results = await searchMovies(keyword);
        setMovieCache((prev) => ({ ...prev, [category]: results }));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [movieCache]
  );

  useEffect(() => {
    if (activeTab) loadMovies(activeTab);
  }, [activeTab, loadMovies]);



  const movies = movieCache[activeTab] || [];
  const getInitials = (name) =>
    name
      .trim()
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);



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
      {/* Navbar */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(10, 15, 30, 0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          padding: '0 32px',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366F1, #14B8A6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.1rem', fontWeight: 700, color: 'white',
            }}
          >
            ✦
          </div>
          <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#E2E8F0' }}>
            SuperApp
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link
            to="/dashboard"
            id="movies-dashboard-link"
            style={{
              color: '#94A3B8', textDecoration: 'none', fontSize: '0.9rem',
              fontWeight: 500, padding: '6px 14px', borderRadius: '8px',
              background: 'rgba(255,255,255,0.05)', transition: 'background 200ms ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
          >
            ← Dashboard
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '32px', height: '32px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366F1, #14B8A6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.75rem', fontWeight: 700, color: 'white',
              }}
              aria-hidden="true"
            >
              {getInitials(user.name || 'U')}
            </div>
            <span style={{ color: '#94A3B8', fontSize: '0.85rem' }}>{user.name}</span>
          </div>

          {/* Logout button */}
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            id="nav-logout-btn"
            className="btn-secondary"
            style={{
              borderColor: 'rgba(244, 63, 94, 0.3)',
              color: '#F43F5E',
              padding: '6px 14px',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              background: 'rgba(244, 63, 94, 0.05)',
              transition: 'all 200ms ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(244, 63, 94, 0.15)';
              e.currentTarget.style.borderColor = 'rgba(244, 63, 94, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(244, 63, 94, 0.05)';
              e.currentTarget.style.borderColor = 'rgba(244, 63, 94, 0.3)';
            }}
            aria-label="Log out of SuperApp"
          >
            🚪 Logout
          </button>
        </div>
      </nav>

      <main style={{ padding: '32px', maxWidth: '1400px', margin: '0 auto' }}>
        {/* Page header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '28px' }}>
          <div>
            <h1
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '1.75rem', fontWeight: 700, color: '#E2E8F0',
              }}
            >
              🎬 Entertainment
            </h1>
            <p style={{ color: '#64748B', fontSize: '0.9rem', marginTop: '4px' }}>
              Browse movies from your favorite genres
            </p>
          </div>
        </div>

        {/* Category tab bar */}
        <div
          role="tablist"
          aria-label="Movie genre tabs"
          style={{
            display: 'flex',
            gap: '4px',
            overflowX: 'auto',
            paddingBottom: '2px',
            marginBottom: '28px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeTab === cat}
              id={`tab-${cat.toLowerCase()}`}
              onClick={() => setActiveTab(cat)}
              style={{
                flexShrink: 0,
                padding: '10px 20px',
                fontSize: '0.9rem',
                fontWeight: 500,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: activeTab === cat ? '#6366F1' : '#64748B',
                borderBottom: activeTab === cat ? '2px solid #6366F1' : '2px solid transparent',
                transition: 'all 200ms ease',
                marginBottom: '-1px',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Movie grid */}
        {loading && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '16px',
            }}
            className="movies-grid"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {error && !loading && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '60px 24px',
              maxWidth: '500px',
              margin: '0 auto',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px',
              textAlign: 'center',
            }}
          >
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>😕</p>
            <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.2rem', fontWeight: 600, color: '#E2E8F0', marginBottom: '8px' }}>
              Couldn't load movies
            </p>
            <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '16px' }}>{error}</p>
            <button className="btn-secondary" onClick={() => loadMovies(activeTab, true)}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 24px' }}>
            <p style={{ fontSize: '3rem', marginBottom: '12px' }}>🎭</p>
            <p
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '1.2rem',
                fontWeight: 600,
                color: '#E2E8F0',
                marginBottom: '8px',
              }}
            >
              No movies found
            </p>
            <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
              Try a different category or check your API key.
            </p>
          </div>
        )}

        {!loading && !error && movies.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '16px',
            }}
            className="movies-grid"
          >
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onClick={setSelectedMovie}
              />
            ))}
          </div>
        )}
      </main>

      {/* Movie modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      <style>{`
        @media (max-width: 1024px) {
          .movies-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .movies-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .movies-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default Movies;
