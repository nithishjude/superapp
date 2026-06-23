import React, { useState, useEffect, useRef, useCallback } from 'react';

const pad = (n) => String(n).padStart(2, '0');

const playBeep = () => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const playTone = (freq, start, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      gain.gain.setValueAtTime(0.4, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + duration);
    };
    playTone(880, 0, 0.25);
    playTone(1100, 0.3, 0.25);
    playTone(880, 0.6, 0.5);
  } catch {}
};

const CIRCLE_R = 54;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_R;

const TimerWidget = () => {
  const [inputH, setInputH] = useState(0);
  const [inputM, setInputM] = useState(5);
  const [inputS, setInputS] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [status, setStatus] = useState('idle'); // idle | running | paused | done
  const intervalRef = useRef(null);

  const clearTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleStart = () => {
    const total = inputH * 3600 + inputM * 60 + inputS;
    if (total <= 0) return;
    setTotalSeconds(total);
    setRemaining(total);
    setStatus('running');
  };

  useEffect(() => {
    if (status === 'running') {
      clearTimer();
      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            clearTimer();
            setStatus('done');
            playBeep();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return clearTimer;
  }, [status]);

  const handlePause = () => { clearTimer(); setStatus('paused'); };
  const handleResume = () => setStatus('running');
  const handleReset = () => {
    clearTimer();
    setStatus('idle');
    setRemaining(0);
    setTotalSeconds(0);
  };

  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  const progress = totalSeconds > 0 ? remaining / totalSeconds : 0;
  const strokeDashoffset = CIRCLE_CIRCUMFERENCE * (1 - progress);

  return (
    <div style={{ height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <span style={{ fontSize: '1.2rem' }}>⏱️</span>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#6366F1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Timer
        </h3>
      </div>

      {/* SVG progress ring + time display */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px', position: 'relative' }}>
        <svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true">
          {/* Background circle */}
          <circle cx="70" cy="70" r={CIRCLE_R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
          {/* Progress circle */}
          <circle
            cx="70" cy="70" r={CIRCLE_R}
            fill="none"
            stroke={status === 'done' ? '#F43F5E' : '#6366F1'}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRCLE_CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 70 70)"
            style={{ transition: 'stroke-dashoffset 0.8s ease, stroke 300ms ease' }}
          />
        </svg>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
          {status === 'done' ? (
            <div style={{ animation: 'pulse 0.5s ease infinite alternate' }}>
              <div style={{ fontSize: '1.5rem' }}>🎉</div>
              <div style={{ fontSize: '0.75rem', color: '#F43F5E', fontWeight: 700 }}>Time's Up!</div>
            </div>
          ) : (
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.4rem', fontWeight: 700, color: '#E2E8F0', letterSpacing: '0.05em' }}>
              {pad(hours)}:{pad(minutes)}:{pad(seconds)}
            </div>
          )}
        </div>
      </div>

      {/* Input spinners (only when idle) */}
      {status === 'idle' && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
          {[
            { label: 'HH', value: inputH, setter: setInputH, max: 23 },
            { label: 'MM', value: inputM, setter: setInputM, max: 59 },
            { label: 'SS', value: inputS, setter: setInputS, max: 59 },
          ].map(({ label, value, setter, max }, i) => (
            <React.Fragment key={label}>
              {i > 0 && <span style={{ color: '#6366F1', fontSize: '1.4rem', fontWeight: 700 }}>:</span>}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                <label style={{ fontSize: '0.65rem', color: '#64748B', fontWeight: 600 }}>{label}</label>
                <input
                  type="number"
                  min={0}
                  max={max}
                  value={value}
                  onChange={(e) => setter(Math.max(0, Math.min(max, parseInt(e.target.value) || 0)))}
                  aria-label={label}
                  style={{
                    width: '56px',
                    height: '44px',
                    textAlign: 'center',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    color: '#E2E8F0',
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    fontFamily: 'Space Grotesk, sans-serif',
                  }}
                />
              </div>
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {status === 'idle' && (
          <button className="btn-primary" onClick={handleStart} style={{ padding: '10px 24px' }} id="timer-start-btn">
            ▶ Start
          </button>
        )}
        {status === 'running' && (
          <button className="btn-secondary" onClick={handlePause} id="timer-pause-btn" aria-label="Pause timer">
            ⏸ Pause
          </button>
        )}
        {status === 'paused' && (
          <button className="btn-primary" onClick={handleResume} style={{ padding: '10px 20px' }} id="timer-resume-btn" aria-label="Resume timer">
            ▶ Resume
          </button>
        )}
        {(status === 'paused' || status === 'running' || status === 'done') && (
          <button className="btn-secondary" onClick={handleReset} id="timer-reset-btn" aria-label="Reset timer">
            ↺ Reset
          </button>
        )}
      </div>

      <style>{`
        @keyframes pulse {
          from { transform: scale(1); }
          to { transform: scale(1.12); }
        }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          opacity: 0.5;
        }
      `}</style>
    </div>
  );
};

export default TimerWidget;
