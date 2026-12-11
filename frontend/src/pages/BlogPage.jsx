import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getPosts(search ? { q: search } : {})
      .then((res) => setPosts(res.posts || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [search]);

  return (
    <div>
      <PageBanner title="News & Blog" crumb="News/Blog" />

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '460px', marginBottom: '32px' }}>
            <input
              type="search"
              className="form-control"
              placeholder="Search news, announcements, and publications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <p>Loading articles...</p>
          ) : (
            <div className="news-grid">
              {posts.map((post, idx) => (
                <Reveal
                  key={post.slug}
                  variant="up"
                  delay={(idx % 3) * 80}
                  as="article"
                  className="news-card"
                >
                  <div>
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

          {!loading && posts.length === 0 && <p>No posts found.</p>}
        </div>
      </section>
    </div>
  );
}
