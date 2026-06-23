import React, { useEffect, useState, useRef, useCallback } from 'react';
import { fetchTopHeadlines } from '../services/newsApi';

const SkeletonBar = ({ width = '100%', height = '16px', style = {} }) => (
  <div className="skeleton" style={{ width, height, borderRadius: '6px', ...style }} />
);

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const intervalRef = useRef(null);

  const startAutoRotate = useCallback((total) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (total <= 0) return;
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 3000);
  }, []);

  const loadNews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTopHeadlines();
      const valid = data.filter((a) => a.title && a.title !== '[Removed]');
      setArticles(valid);
      setIndex(0);
      startAutoRotate(valid.length);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [startAutoRotate]);

  useEffect(() => {
    loadNews();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [loadNews]);

  const handleNav = (dir) => {
    if (!articles.length) return;
    setIndex((prev) => (prev + dir + articles.length) % articles.length);
    startAutoRotate(articles.length);
  };

  const article = articles[index] || null;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <span style={{ fontSize: '1.2rem' }}>📰</span>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#6366F1', textTransform: 'uppercase', letterSpacing: '0.05em', flex: 1 }}>
          Top News
        </h3>
        {!loading && !error && articles.length > 0 && (
          <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
            {index + 1}/{articles.length}
          </span>
        )}
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
          <SkeletonBar height="110px" />
          <SkeletonBar height="18px" width="90%" />
          <SkeletonBar height="14px" />
          <SkeletonBar height="14px" width="70%" />
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center', padding: '20px 0' }}>
          <p style={{ fontSize: '1.5rem', marginBottom: '4px' }}>📡</p>
          <p style={{ color: '#94A3B8', fontSize: '0.8rem', marginBottom: '12px' }}>{error}</p>
          <button
            className="btn-secondary"
            style={{ padding: '6px 14px', fontSize: '0.75rem', margin: '0 auto' }}
            onClick={loadNews}
          >
            Retry
          </button>
        </div>
      )}

      {/* Article */}
      {!loading && !error && article && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            {/* Thumbnail */}
            {article.urlToImage && (
              <div style={{ width: '100%', height: '110px', borderRadius: '10px', overflow: 'hidden', marginBottom: '10px', background: 'rgba(255,255,255,0.06)' }}>
                <img
                  src={article.urlToImage}
                  alt={article.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  loading="lazy"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            )}

            {/* Source */}
            <p style={{ fontSize: '0.72rem', color: '#14B8A6', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>
              {article.source?.name || 'News'}
            </p>

            {/* Headline */}
            <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#E2E8F0', lineHeight: 1.4, marginBottom: '6px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {article.title}
            </p>

            {/* Description */}
            {article.description && (
              <p style={{ fontSize: '0.78rem', color: '#94A3B8', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {article.description}
              </p>
            )}

            {/* Read more */}
            {article.url && (
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.75rem', color: '#6366F1', fontWeight: 600, marginTop: '6px', display: 'inline-block', textDecoration: 'none' }}
              >
                Read more →
              </a>
            )}
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px' }}>
            <button onClick={() => handleNav(-1)} className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.9rem' }} aria-label="Previous article">
              ‹
            </button>

            <div style={{ display: 'flex', gap: '4px' }}>
              {articles.slice(0, Math.min(articles.length, 10)).map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setIndex(i); startAutoRotate(articles.length); }}
                  aria-label={`Article ${i + 1}`}
                  style={{
                    width: i === index ? '14px' : '5px',
                    height: '5px',
                    borderRadius: '3px',
                    background: i === index ? '#6366F1' : 'rgba(255,255,255,0.2)',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'all 200ms ease',
                  }}
                />
              ))}
            </div>

            <button onClick={() => handleNav(1)} className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.9rem' }} aria-label="Next article">
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsWidget;
