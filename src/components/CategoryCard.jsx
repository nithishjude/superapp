import React from 'react';

const ICONS = {
  Action: '⚔️',
  Comedy: '😂',
  Drama: '🎭',
  Music: '🎵',
  Sports: '🏆',
  Thriller: '🔪',
  Fantasy: '🧙',
  Romance: '💫',
};

const CategoryCard = ({ name, selected, onToggle }) => {
  return (
    <button
      onClick={() => onToggle(name)}
      id={`category-card-${name.toLowerCase()}`}
      aria-pressed={selected}
      aria-label={`${name} category${selected ? ', selected' : ''}`}
      style={{
        position: 'relative',
        width: '140px',
        height: '140px',
        background: selected
          ? 'rgba(99, 102, 241, 0.15)'
          : 'rgba(255, 255, 255, 0.04)',
        border: selected
          ? '2px solid #6366F1'
          : '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '16px',
        backdropFilter: 'blur(12px)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        transition: 'all 200ms ease',
        color: '#E2E8F0',
        fontFamily: 'Inter, sans-serif',
        outline: 'none',
        boxShadow: selected
          ? '0 0 20px rgba(99, 102, 241, 0.25)'
          : 'none',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
        e.currentTarget.style.boxShadow = selected
          ? '0 8px 30px rgba(99, 102, 241, 0.35)'
          : '0 8px 30px rgba(0, 0, 0, 0.4)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = selected
          ? '0 0 20px rgba(99, 102, 241, 0.25)'
          : 'none';
      }}
    >
      {/* Checkmark badge */}
      {selected && (
        <span
          style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            width: '22px',
            height: '22px',
            borderRadius: '50%',
            background: '#6366F1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.7rem',
            fontWeight: 700,
            color: 'white',
          }}
          aria-hidden="true"
        >
          ✓
        </span>
      )}

      <span style={{ fontSize: '2.5rem' }} aria-hidden="true">
        {ICONS[name] || '🎬'}
      </span>
      <span
        style={{
          fontSize: '0.875rem',
          fontWeight: 600,
          color: selected ? '#A5B4FC' : '#E2E8F0',
        }}
      >
        {name}
      </span>
    </button>
  );
};

export default CategoryCard;
