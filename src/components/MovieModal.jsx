import React, { useEffect, useState, useRef, useCallback } from 'react';
import { fetchMovieDetails } from '../services/movieApi';

const MovieModal = ({ movie, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [visible, setVisible] = useState(false);
  const modalRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    // Animate in
    requestAnimationFrame(() => setVisible(true));

    // Fetch details
    const load = async () => {
      try {
        const data = await fetchMovieDetails(movie.imdbID);
        setDetails(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();

    // Focus close button
    setTimeout(() => closeRef.current?.focus(), 100);
  }, [movie.imdbID]);

  // Focus trap
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'Tab') {
        const focusable = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(onClose, 250);
  }, [onClose]);

  const hasPoster = details?.Poster && details.Poster !== 'N/A';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Movie details: ${movie.Title}`}
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '24px',
        opacity: visible ? 1 : 0,
        transition: 'opacity 250ms ease',
      }}
    >
      <div
        ref={modalRef}
        style={{
          maxWidth: '680px',
          width: '100%',
          background: 'rgba(15, 23, 42, 0.96)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '20px',
          backdropFilter: 'blur(20px)',
          overflow: 'hidden',
          transform: visible ? 'scale(1)' : 'scale(0.9)',
          transition: 'transform 250ms ease',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {/* Close button */}
        <button
          ref={closeRef}
          onClick={handleClose}
          id="movie-modal-close"
          aria-label="Close movie details"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            zIndex: 10,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#E2E8F0',
            fontSize: '1rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          ✕
        </button>

        {loading && (
          <div style={{ padding: '48px', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🎬</div>
            <p style={{ color: '#94A3B8' }}>Loading movie details...</p>
          </div>
        )}

        {error && !loading && (
          <div style={{ padding: '48px', textAlign: 'center' }}>
            <p style={{ fontSize: '2rem', marginBottom: '8px' }}>😕</p>
            <p style={{ color: '#94A3B8' }}>{error}</p>
          </div>
        )}

        {details && !loading && (
          <div style={{ display: 'flex', gap: '0' }}>
            {/* Poster */}
            <div
              style={{
                flexShrink: 0,
                width: '200px',
                minHeight: '300px',
                background: 'rgba(255,255,255,0.04)',
              }}
            >
              {hasPoster ? (
                <img
                  src={details.Poster}
                  alt={details.Title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <span style={{ fontSize: '3rem' }}>🎬</span>
                  <span style={{ color: '#64748B', fontSize: '0.75rem' }}>No poster</span>
                </div>
              )}
            </div>

            {/* Details */}
            <div style={{ flex: 1, padding: '28px 28px 28px 24px' }}>
              {/* Genre pills */}
              {details.Genre && details.Genre !== 'N/A' && (
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  {details.Genre.split(', ').map((g) => (
                    <span
                      key={g}
                      style={{
                        background: 'rgba(99,102,241,0.2)',
                        border: '1px solid rgba(99,102,241,0.3)',
                        borderRadius: '20px',
                        padding: '2px 10px',
                        fontSize: '0.72rem',
                        color: '#A5B4FC',
                        fontWeight: 600,
                      }}
                    >
                      {g}
                    </span>
                  ))}
                </div>
              )}

              <h2
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: '#E2E8F0',
                  marginBottom: '4px',
                  lineHeight: 1.3,
                }}
              >
                {details.Title}
              </h2>
              <p style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: '16px' }}>
                {details.Year} · {details.Runtime}
              </p>

              {/* Rating */}
              {details.imdbRating && details.imdbRating !== 'N/A' && (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(251,191,36,0.1)',
                    border: '1px solid rgba(251,191,36,0.2)',
                    borderRadius: '8px',
                    padding: '4px 12px',
                    marginBottom: '16px',
                  }}
                >
                  <span style={{ fontSize: '1rem' }}>⭐</span>
                  <span style={{ color: '#FCD34D', fontWeight: 700, fontSize: '1rem' }}>
                    {details.imdbRating}
                  </span>
                  <span style={{ color: '#94A3B8', fontSize: '0.8rem' }}>/10 IMDb</span>
                </div>
              )}

              {/* Meta rows */}
              {[
                { label: '🎬 Director', value: details.Director },
                { label: '🎭 Actors', value: details.Actors },
                { label: '🌍 Country', value: details.Country },
                { label: '🗣 Language', value: details.Language },
              ]
                .filter((r) => r.value && r.value !== 'N/A')
                .map(({ label, value }) => (
                  <div key={label} style={{ marginBottom: '10px' }}>
                    <span style={{ fontSize: '0.75rem', color: '#6366F1', fontWeight: 600 }}>{label}</span>
                    <p style={{ color: '#94A3B8', fontSize: '0.825rem', lineHeight: 1.5, marginTop: '2px' }}>{value}</p>
                  </div>
                ))}

              {/* Plot */}
              {details.Plot && details.Plot !== 'N/A' && (
                <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  <p style={{ fontSize: '0.75rem', color: '#6366F1', fontWeight: 600, marginBottom: '6px' }}>📖 Plot</p>
                  <p style={{ color: '#CBD5E1', fontSize: '0.85rem', lineHeight: 1.6 }}>{details.Plot}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
