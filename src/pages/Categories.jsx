import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import CategoryCard from '../components/CategoryCard';

const ALL_CATEGORIES = [
  'Action', 'Comedy', 'Drama', 'Music',
  'Sports', 'Thriller', 'Fantasy', 'Romance',
];

const Categories = () => {
  const { categories, setCategories } = useStore();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(new Set(categories));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));
  }, []);

  const handleToggle = (name) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  };

  const handleContinue = () => {
    setCategories(Array.from(selected));
    navigate('/dashboard');
  };

  const count = selected.size;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0A0F1E',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 350ms ease, transform 350ms ease',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 800,
            background: 'linear-gradient(135deg, #E2E8F0, #A5B4FC)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '12px',
          }}
        >
          What do you love?
        </h1>
        <p style={{ color: '#64748B', fontSize: '1rem' }}>
          Pick at least 3 categories to personalize your experience.
        </p>
      </div>

      {/* Category grid */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          justifyContent: 'center',
          maxWidth: '720px',
          marginBottom: '32px',
        }}
        role="group"
        aria-label="Category selection"
      >
        {ALL_CATEGORIES.map((cat) => (
          <CategoryCard
            key={cat}
            name={cat}
            selected={selected.has(cat)}
            onToggle={handleToggle}
          />
        ))}
      </div>

      {/* Counter badge */}
      <div
        style={{
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
        aria-live="polite"
        aria-atomic="true"
      >
        <div
          style={{
            background: count >= 3 ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.06)',
            border: `1px solid ${count >= 3 ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: '20px',
            padding: '8px 20px',
            fontSize: '0.9rem',
            fontWeight: 600,
            color: count >= 3 ? '#A5B4FC' : '#64748B',
            transition: 'all 300ms ease',
          }}
        >
          {count} / 3 selected
          {count >= 3 && ' ✓'}
        </div>
      </div>

      {/* Continue button */}
      <button
        className="btn-primary"
        onClick={handleContinue}
        disabled={count < 3}
        id="categories-continue-btn"
        aria-label={count < 3 ? `Select ${3 - count} more categories to continue` : 'Continue to dashboard'}
        style={{ padding: '14px 48px', fontSize: '1rem' }}
      >
        Continue to Dashboard →
      </button>
    </div>
  );
};

export default Categories;
