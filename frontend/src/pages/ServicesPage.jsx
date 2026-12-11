import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import PageBanner from '../components/PageBanner';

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
          <div className="section-kicker">Healthcare Coverage</div>
          <h2 className="section-title">{data.title}</h2>
          <p style={{ maxWidth: '820px', fontSize: '16px', marginBottom: '36px' }}>
            {data.intro}
          </p>

          <div className="services-grid">
            {data.items.map((item) => (
              <div key={item.name} className="service-card">
                <h3 style={{ fontSize: '20px', marginBottom: '10px', color: 'var(--ashia-green-dark)' }}>
                  {item.name}
                </h3>
                <p style={{ margin: 0, fontSize: '14.5px' }}>{item.description}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '40px', textAlign: 'center' }}>
            <Link to="/contact" className="btn btn-primary">
              Find a Registration Point & Enroll Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
