import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import Reveal from './Reveal';

export default function Footer({ site, recentPosts = [] }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  if (!site) return null;

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await api.subscribeNewsletter(email);
      setStatus({ type: 'success', message: res.message });
      setEmail('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const { contactInfo } = site;

  return (
    <>
      <section className="contact-strip">
        <div className="container contact-strip-grid">
          <Reveal variant="up" delay={0}>
            <h4>LOCATION</h4>
            <p>{contactInfo.location}</p>
          </Reveal>
          <Reveal variant="up" delay={80}>
            <h4>OUR HOURS</h4>
            <Link to="/timetable">{contactInfo.hours}</Link>
          </Reveal>
          <Reveal variant="up" delay={160}>
            <h4>CONTACT US</h4>
            <p>
              <Link to="/contact">
                {contactInfo.phone}
                <br />
                {contactInfo.emails[1]}
              </Link>
            </p>
          </Reveal>
          <Reveal variant="up" delay={240}>
            <h4>FOLLOW US</h4>
            <p style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {contactInfo.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </p>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <Reveal variant="up" className="footer-grid">
            <div>
              <h3>{site.shortName}</h3>
              <p style={{ marginTop: 0, color: '#e2e8f0', fontWeight: 600 }}>
                {site.agencyName}
              </p>
              <p style={{ fontSize: '13.5px', color: '#94a3b8' }}>
                {contactInfo.location}
              </p>
            </div>

            <div>
              <h3>PAGES</h3>
              <ul className="footer-links">
                {site.footerPages.map((p) => (
                  <li key={p.label}>
                    <Link to={p.path}>{p.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3>RECENT NEWS</h3>
              {recentPosts.slice(0, 2).map((post) => (
                <div key={post.slug} className="footer-news-item">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  <span>{post.date}</span>
                </div>
              ))}
            </div>

            <div>
              <h3>NEWSLETTER</h3>
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                />
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
              {status.message && (
                <div
                  className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-error'}`}
                  style={{ marginTop: '12px', marginBottom: 0 }}
                >
                  {status.message}
                </div>
              )}
            </div>
          </Reveal>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {site.agencyName} ({site.shortName}). All rights reserved.</span>
            <span>
              <Link to="/privacy-policy" style={{ color: '#94a3b8' }}>
                Privacy Policy
              </Link>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
