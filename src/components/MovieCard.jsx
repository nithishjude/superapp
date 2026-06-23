import React, { useState } from 'react';

const MovieCard = ({ movie, onClick }) => {
  const [hovered, setHovered] = useState(false);
  const hasPoster = movie.Poster && movie.Poster !== 'N/A';

  return (
    <button
      onClick={() => onClick(movie)}
      id={`movie-card-${movie.imdbID}`}
      aria-label={`View details for ${movie.Title}`}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '2/3',
        border: 'none',
        borderRadius: '12px',
        overflow: 'hidden',
        cursor: 'pointer',
        background: 'rgba(255,255,255,0.06)',
        transition: 'transform 200ms ease, box-shadow 200ms ease',
        transform: hovered ? 'scale(1.05)' : 'scale(1)',
        boxShadow: hovered ? '0 16px 48px rgba(0,0,0,0.5)' : '0 4px 16px rgba(0,0,0,0.3)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Poster */}
      {hasPoster ? (
        <img
          src={movie.Poster}
          alt={movie.Title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(20,184,166,0.1))',
            padding: '16px',
          }}
        >
          <span style={{ fontSize: '3rem' }}>🎬</span>
          <p style={{ color: '#94A3B8', fontSize: '0.8rem', textAlign: 'center', lineHeight: 1.4 }}>
            {movie.Title}
          </p>
        </div>
      )}

      {/* Year badge */}
      <div
        style={{
          position: 'absolute',
          top: '8px',
          left: '8px',
          background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(6px)',
          borderRadius: '6px',
          padding: '3px 8px',
          fontSize: '0.72rem',
          fontWeight: 600,
          color: '#E2E8F0',
          border: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        {movie.Year}
      </div>

      {/* Hover overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(99,102,241,0.3) 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '16px',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 200ms ease',
        }}
        aria-hidden="true"
      >
        <p
          style={{
            fontSize: '0.875rem',
            fontWeight: 600,
            color: 'white',
            marginBottom: '6px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textAlign: 'left',
          }}
        >
          {movie.Title}
        </p>
        <span
          style={{
            fontSize: '0.75rem',
            color: '#A5B4FC',
            fontWeight: 600,
          }}
        >
          View Details →
        </span>
      </div>
    </button>
  );
};

export default MovieCard;
