import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';

const PAGE_SIZE = 12;

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getPosts()
      .then((res) => setPosts(res.posts || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const set = new Set(['All']);
    posts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (!q) return true;
      return `${p.title || ''} ${p.excerpt || ''} ${p.author || ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [posts, search, activeCategory]);

  const visiblePosts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div>
      <PageBanner title="News & Blog" crumb="News/Blog" />

      <section className="section">
        <div className="container">
          <div className="blog-toolbar">
            <input
              type="search"
              className="form-control"
              style={{ maxWidth: '420px' }}
              placeholder="Search news, announcements, and publications..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
            />

            <div className="blog-categories" role="tablist" aria-label="News categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`cat-pill ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => {
                    setActiveCategory(cat);
                    setVisibleCount(PAGE_SIZE);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {!loading && (
            <p className="blog-count">
              Showing <strong>{visiblePosts.length}</strong> of{' '}
              <strong>{filtered.length}</strong> news articles
            </p>
          )}

          {loading ? (
            <p>Loading articles...</p>
          ) : (
            <div className="news-grid">
              {visiblePosts.map((post, idx) => (
                <Reveal
                  key={post.slug}
                  variant="up"
                  delay={(idx % 3) * 70}
                  as="article"
                  className="news-card"
                >
                  <div>
                    {post.image && (
                      <Link to={`/blog/${post.slug}`} className="news-card-img-wrap">
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.parentElement.style.display = 'none';
                          }}
                        />
                      </Link>
                    )}
                    <div className="news-meta">
                      {post.category} • {post.date}
                    </div>
                    <h4 style={{ marginTop: '8px' }}>
                      <Link to={`/blog/${post.slug}`} style={{ color: 'var(--ashia-dark)' }}>
                        {post.title}
                      </Link>
                    </h4>
                    <p>{post.excerpt}</p>
                  </div>
                  <Link to={`/blog/${post.slug}`} style={{ fontWeight: 700, fontSize: '13px' }}>
                    Read Article →
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          {!loading && hasMore && (
            <div style={{ textAlign: 'center', marginTop: '36px' }}>
              <button
                type="button"
                className="btn btn-outline-green"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              >
                Load More News ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}

          {!loading && filtered.length === 0 && <p>No posts found matching your search.</p>}
        </div>
      </section>
    </div>
  );
}
