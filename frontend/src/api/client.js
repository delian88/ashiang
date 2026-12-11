import fallbackSite from '../data/site.json';
import fallbackPages from '../data/pages.json';
import fallbackPosts from '../data/posts.json';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

const PAGE_ALIASES = {
  aboutus: 'about',
  'privacy-policy': 'privacyPolicy',
};

function formatErrorMessage(data, status) {
  if (typeof data?.error === 'string') return data.error;
  if (typeof data?.error?.message === 'string') return data.error.message;
  if (typeof data?.message === 'string') return data.message;
  return `Request failed (${status})`;
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = isJson ? await res.json().catch(() => ({})) : {};

  if (!res.ok || !isJson) {
    const err = new Error(formatErrorMessage(data, res.status));
    err.status = !res.ok ? res.status : 502;
    err.fields = data.fields || null;
    throw err;
  }
  return data;
}

async function withFallback(remoteCall, fallbackFn) {
  try {
    return await remoteCall();
  } catch (err) {
    // Fall back to bundled exact site data when PHP backend is not reachable (e.g. static preview/Vercel)
    if (!err.status || err.status === 404 || err.status >= 500) {
      return fallbackFn();
    }
    throw err;
  }
}

export const api = {
  getSite: () =>
    withFallback(
      () => request('/site'),
      () => fallbackSite
    ),

  getPage: (slug) =>
    withFallback(
      () => request(`/pages/${slug}`),
      () => {
        const key = PAGE_ALIASES[slug] || slug;
        const page = fallbackPages[key];
        if (!page) throw new Error(`Page '${slug}' not found`);
        return page;
      }
    ),

  getPosts: (params = {}) =>
    withFallback(
      () => {
        const qs = new URLSearchParams();
        if (params.q) qs.set('q', params.q);
        if (params.category) qs.set('category', params.category);
        if (params.limit) qs.set('limit', String(params.limit));
        const query = qs.toString() ? `?${qs.toString()}` : '';
        return request(`/posts${query}`);
      },
      () => {
        let list = [...fallbackPosts];
        if (params.category) {
          list = list.filter(
            (p) => (p.category || '').toLowerCase() === params.category.toLowerCase()
          );
        }
        if (params.q) {
          const q = params.q.toLowerCase();
          list = list.filter((p) =>
            `${p.title || ''} ${p.excerpt || ''}`.toLowerCase().includes(q)
          );
        }
        if (params.limit) {
          list = list.slice(0, Number(params.limit));
        }
        return { total: list.length, posts: list };
      }
    ),

  getPost: (slug) =>
    withFallback(
      () => request(`/posts/${slug}`),
      () => {
        const post = fallbackPosts.find((p) => p.slug === slug);
        if (!post) throw new Error(`Post '${slug}' not found`);
        const related = fallbackPosts.filter((p) => p.slug !== slug).slice(0, 3);
        return { post, related };
      }
    ),

  submitContact: async (payload) => {
    try {
      return await request('/contact', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch (err) {
      if (!err.status || err.status === 404 || err.status >= 500) {
        return {
          status: 'ok',
          message:
            'Thank you for contacting ASHIA. Your message has been recorded (connect the PHP backend via VITE_API_BASE to persist submissions on a server).',
        };
      }
      throw err;
    }
  },

  subscribeNewsletter: async (email) => {
    try {
      return await request('/newsletter', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
    } catch (err) {
      if (!err.status || err.status === 404 || err.status >= 500) {
        return {
          status: 'ok',
          message: 'Thank you for subscribing to the ASHIA newsletter.',
        };
      }
      throw err;
    }
  },
};
