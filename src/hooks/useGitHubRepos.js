import { useEffect, useState } from 'react';

const CACHE_TTL_MS = 20 * 60 * 1000;

export function useGitHubRepos(username, fallbackRepos = []) {
  const [repos, setRepos] = useState(fallbackRepos);
  const [status, setStatus] = useState('loading'); // 'loading' | 'live' | 'cached' | 'fallback'

  useEffect(() => {
    if (!username) {
      setStatus('fallback');
      return undefined;
    }

    const cacheKey = `gh-repos:${username}`;
    let cancelled = false;

    try {
      const raw = localStorage.getItem(cacheKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (
          parsed &&
          Array.isArray(parsed.data) &&
          Date.now() - parsed.timestamp < CACHE_TTL_MS
        ) {
          setRepos(parsed.data);
          setStatus('cached');
          return undefined;
        }
      }
    } catch {
      // Ignore storage read failures
    }

    const controller = new AbortController();
    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled || !Array.isArray(data)) return;
        const cleaned = data
          .filter((r) => !r.fork)
          .slice(0, 6)
          .map((r) => ({
            id: r.id,
            name: r.name,
            description: r.description,
            language: r.language,
            stars: r.stargazers_count,
            updatedAt: r.updated_at,
            url: r.html_url,
          }));

        if (cleaned.length > 0) {
          setRepos(cleaned);
          setStatus('live');
          try {
            localStorage.setItem(
              cacheKey,
              JSON.stringify({ timestamp: Date.now(), data: cleaned })
            );
          } catch {
            // Ignore storage write failures
          }
        } else {
          setStatus('fallback');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRepos(fallbackRepos);
          setStatus('fallback');
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [username, fallbackRepos]);

  return { repos, status };
}
