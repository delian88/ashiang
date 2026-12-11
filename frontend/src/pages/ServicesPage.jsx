import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';

export default function ServicesPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.getPage('services').then(setData).catch(console.error);
  }, []);

  if (!data) {
    return (
      <div className="container section">
        <p>Loading Services...</p>
      </div>
    );
  }

  return (
    <div>
      <PageBanner title="Services" crumb="Services" />

      <section className="section">
        <div className="container">
          <Reveal variant="up">
            <div className="section-kicker">Healthcare Coverage</div>
            <h2 className="section-title">{data.title}</h2>
            <p style={{ maxWidth: '820px', fontSize: '16px', marginBottom: '36px' }}>
              {data.intro}
            </p>
          </Reveal>

          <div className="services-grid">
            {data.items.map((item, idx) => (
              <Reveal key={item.name} variant="scale" delay={(idx % 3) * 80} className="service-card">
                <h3 style={{ fontSize: '20px', marginBottom: '10px', color: 'var(--ashia-green-dark)' }}>
                  {item.name}
                </h3>
                <p style={{ margin: 0, fontSize: '14.5px' }}>{item.description}</p>
              </Reveal>
            ))}
          </div>

          <Reveal variant="up" delay={120} style={{ marginTop: '40px', textAlign: 'center' }}>
            <Link to="/contact" className="btn btn-primary">
              Find a Registration Point & Enroll Today
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
