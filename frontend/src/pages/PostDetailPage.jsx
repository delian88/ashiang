import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';

export default function PostDetailPage() {
  const { slug } = useParams();
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    api
      .getPost(slug)
      .then(setResult)
      .catch((err) => setError(err.message));
  }, [slug]);

  if (error) {
    return (
      <div className="container section">
        <div className="alert alert-error">{error}</div>
        <Link to="/blog" className="btn btn-outline-green">
          Back to News/Blog
        </Link>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="container section">
        <p>Loading article...</p>
      </div>
    );
  }

  const { post, related } = result;

  return (
    <div>
      <PageBanner title="News & Blog" crumb={post.title} />

      <section className="section">
        <div className="container" style={{ maxWidth: '880px' }}>
          <Reveal variant="up">
            <div className="news-meta" style={{ marginBottom: '10px' }}>
              {post.category} • {post.date}
              {post.author ? ` • By ${post.author}` : ''}
            </div>
            <h1 style={{ fontSize: 'clamp(24px, 3vw, 34px)', marginBottom: '22px' }}>
              {post.title}
            </h1>

            {post.image && (
              <div className="post-hero-image">
                <img
                  src={post.image}
                  alt={post.title}
                  onError={(e) => {
                    e.currentTarget.parentElement.style.display = 'none';
                  }}
                />
              </div>
            )}

            <div style={{ fontSize: '16px', lineHeight: 1.85 }}>
              {(post.content || []).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {post.videos?.length > 0 && (
              <div style={{ display: 'grid', gap: '20px', marginTop: '24px' }}>
                {post.videos.map((src, i) => (
                  <div key={i} className="video-frame">
                    <iframe
                      src={src}
                      title={`${post.title} video ${i + 1}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ))}
              </div>
            )}
          </Reveal>

          <div style={{ marginTop: '32px' }}>
            <Link to="/blog" className="btn btn-outline-green">
              ← Back to All News
            </Link>
          </div>

          {related?.length > 0 && (
            <div style={{ marginTop: '52px' }}>
              <h3 style={{ marginBottom: '20px' }}>What you can read next</h3>
              <div className="news-grid">
                {related.map((item) => (
                  <article key={item.slug} className="news-card">
                    <div>
                      <div className="news-meta">{item.date}</div>
                      <h4 style={{ marginTop: '8px', fontSize: '15px' }}>{item.title}</h4>
                    </div>
                    <Link to={`/blog/${item.slug}`} style={{ fontWeight: 700, fontSize: '13px' }}>
                      Read More →
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
