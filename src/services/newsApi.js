import axios from 'axios';

// Hacker News Firebase API — free, no API key, CORS-friendly, rock-solid uptime
const HN_BASE = 'https://hacker-news.firebaseio.com/v0';

export const fetchTopHeadlines = async () => {
  // 1. Get top story IDs (returns up to 500)
  const idsRes = await axios.get(`${HN_BASE}/topstories.json`, { timeout: 8000 });
  const ids = (idsRes.data || []).slice(0, 20);

  if (!ids.length) throw new Error('No stories available');

  // 2. Fetch all stories in parallel
  const results = await Promise.allSettled(
    ids.map((id) =>
      axios
        .get(`${HN_BASE}/item/${id}.json`, { timeout: 5000 })
        .then((r) => r.data)
    )
  );

  const stories = results
    .filter((r) => r.status === 'fulfilled' && r.value?.type === 'story' && r.value?.title)
    .map((r) => r.value);

  if (!stories.length) throw new Error('Could not load stories');

  return stories.map((s) => {
    // Extract domain for source name
    let sourceName = 'Hacker News';
    try {
      if (s.url) sourceName = new URL(s.url).hostname.replace(/^www\./, '');
    } catch {}

    const timeAgo = s.time
      ? (() => {
          const diff = Math.floor((Date.now() - s.time * 1000) / 60000);
          if (diff < 60) return `${diff}m ago`;
          if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
          return `${Math.floor(diff / 1440)}d ago`;
        })()
      : '';

    return {
      title:       s.title,
      description: `⬆ ${s.score ?? 0} points · 💬 ${s.descendants ?? 0} comments · ${timeAgo}`,
      url:         s.url || `https://news.ycombinator.com/item?id=${s.id}`,
      urlToImage:  null,
      source:      { name: sourceName },
      publishedAt: s.time ? new Date(s.time * 1000).toISOString() : '',
    };
  });
};
