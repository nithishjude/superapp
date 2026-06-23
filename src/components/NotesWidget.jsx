import React, { useRef, useCallback } from 'react';
import useStore from '../store/useStore';

const NotesWidget = () => {
  const { notes, setNotes } = useStore();
  const debounceRef = useRef(null);

  const handleChange = useCallback(
    (e) => {
      const value = e.target.value;
      // Immediate Zustand update
      setNotes(value);
      // Debounced localStorage (setNotes already syncs, but we debounce the event to not spam)
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        // localStorage is already synced inside setNotes, nothing extra needed
      }, 300);
    },
    [setNotes]
  );

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all notes? This cannot be undone.')) {
      setNotes('');
    }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <span style={{ fontSize: '1.2rem' }}>📝</span>
        <h3
          style={{
            fontSize: '0.95rem',
            fontWeight: 600,
            color: '#6366F1',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            flex: 1,
          }}
        >
          Notes
        </h3>
        <button
          onClick={handleClear}
          className="btn-secondary"
          style={{ padding: '4px 12px', fontSize: '0.75rem' }}
          id="notes-clear-btn"
          aria-label="Clear all notes"
        >
          Clear
        </button>
      </div>

      <textarea
        id="notes-textarea"
        value={notes}
        onChange={handleChange}
        placeholder="Start typing your notes here... They auto-save as you type 💾"
        aria-label="Notes input"
        style={{
          flex: 1,
          width: '100%',
          minHeight: '180px',
          resize: 'none',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '10px',
          padding: '12px',
          color: '#E2E8F0',
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.875rem',
          lineHeight: 1.6,
          outline: 'none',
          transition: 'border-color 200ms ease',
          caretColor: '#6366F1',
        }}
        onFocus={(e) => { e.target.style.borderColor = '#6366F1'; }}
        onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}
      />

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '8px',
        }}
      >
        <span
          style={{
            fontSize: '0.72rem',
            color: '#475569',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          <span style={{ fontSize: '0.85rem' }}>💾</span> Auto-saved
        </span>
        <span style={{ fontSize: '0.72rem', color: '#64748B' }}>
          {notes.length.toLocaleString()} characters
        </span>
      </div>
    </div>
  );
};

export default NotesWidget;
