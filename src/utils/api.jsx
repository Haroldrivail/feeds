import { FALLBACK_ARTICLES } from '../data/fallbackNews';

export const fetchWithRetry = async (url, retries = 2, delay = 600) => {
  let lastError;

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    } catch (error) {
      lastError = error;
      if (i < retries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 2;
      }
    }
  }

  throw lastError;
};

const apiCache = new Map();
const CACHE_DURATION = 15 * 60 * 1000;

export const fetchWithCache = async (url, forceRefresh = false) => {
  const now = Date.now();
  const cacheKey = url;

  if (!forceRefresh && apiCache.has(cacheKey)) {
    const cachedData = apiCache.get(cacheKey);
    if (now - cachedData.timestamp < CACHE_DURATION) {
      return cachedData.data;
    }
  }

  const data = await fetchWithRetry(url);
  apiCache.set(cacheKey, { data, timestamp: now });
  return data;
};

const IS_PRODUCTION = import.meta.env.PROD;
const API_PROXY = '/api/news';
const NEWS_API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const NEWS_API_KEY = import.meta.env.VITE_API_KEY;

function hasLiveCredentials() {
  if (IS_PRODUCTION) return true;
  return Boolean(
    NEWS_API_BASE_URL &&
      NEWS_API_KEY &&
      NEWS_API_KEY !== 'your_api_key_here',
  );
}

const buildNewsApiUrl = (endpoint, params = {}) => {
  if (IS_PRODUCTION) {
    const url = new URL(API_PROXY, window.location.origin);
    url.searchParams.append('endpoint', endpoint);
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.append(key, value);
      }
    });
    return url.toString();
  }

  const url = new URL(`${NEWS_API_BASE_URL}${endpoint}`);
  url.searchParams.append('apiKey', NEWS_API_KEY);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.append(key, value);
    }
  });
  return url.toString();
};

function queryFallback({ category = null, query = '', pageSize = 12, page = 1 }) {
  let pool = FALLBACK_ARTICLES;

  if (category) {
    pool = pool.filter((item) => item.category === category);
  }

  if (query && query.trim()) {
    const q = query.trim().toLowerCase();
    pool = pool.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.source.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  }

  const totalResults = pool.length;
  const start = (Math.max(1, page) - 1) * pageSize;
  const articles = pool.slice(start, start + pageSize);

  return {
    status: 'ok',
    totalResults,
    articles,
    isDemo: true,
  };
}

export const searchNews = async (query, options = {}) => {
  const {
    language = 'en',
    sortBy = 'publishedAt',
    pageSize = 20,
    page = 1,
    sources = null,
    domains = null,
    from = null,
    to = null,
    category = null,
  } = options;

  if (!hasLiveCredentials()) {
    return queryFallback({ query, category, pageSize, page });
  }

  try {
    const url = buildNewsApiUrl('/everything', {
      q: query,
      language,
      sortBy,
      pageSize,
      page,
      sources,
      domains,
      from,
      to,
    });

    const data = await fetchWithCache(url);
    if (data.status === 'error') {
      throw new Error(data.message || 'News API error');
    }
    return { ...data, isDemo: false };
  } catch (error) {
    console.warn('Live search unavailable, serving editorial archive:', error);
    return queryFallback({ query, category, pageSize, page });
  }
};

export const getTopHeadlines = async (options = {}) => {
  const {
    country = 'us',
    category = null,
    sources = null,
    pageSize = 20,
    page = 1,
  } = options;

  if (!hasLiveCredentials()) {
    return queryFallback({ category, pageSize, page });
  }

  try {
    const url = buildNewsApiUrl('/top-headlines', {
      country: sources ? null : country,
      category,
      sources,
      pageSize,
      page,
    });

    const data = await fetchWithCache(url);
    if (data.status === 'error') {
      throw new Error(data.message || 'News API error');
    }
    return { ...data, isDemo: false };
  } catch (error) {
    console.warn('Live headlines unavailable, serving editorial archive:', error);
    return queryFallback({ category, pageSize, page });
  }
};

export const getNewsByCategory = async (category, options = {}) => {
  return getTopHeadlines({
    ...options,
    category,
  });
};
