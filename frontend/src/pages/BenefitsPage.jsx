import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { api } from '../api/client';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';

export default function BenefitsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.getPage('benefits').then(setData).catch(console.error);
  }, []);

  if (!data) {
    return (
      <div className="container section">
        <p>Loading Benefits...</p>
      </div>
    );
  }

  return (
    <div>
      <PageBanner title="Benefits" crumb="Benefits" />

      <section className="section">
        <div className="container">
          <Reveal variant="up">
            <div className="section-kicker">{data.kicker}</div>
            <h2 className="section-title">{data.title}</h2>
          </Reveal>

          <div style={{ display: 'grid', gap: '20px', marginTop: '28px' }}>
            {data.items.map((item, idx) => (
              <Reveal
                key={item.title}
                variant="left"
                delay={idx * 70}
                className="info-panel"
                style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}
              >
                <CheckCircle2
                  size={24}
                  style={{ color: 'var(--ashia-green)', flexShrink: 0, marginTop: '2px' }}
                />
                <div>
                  <h4 style={{ textTransform: 'none', fontSize: '18px', marginBottom: '8px' }}>
                    {item.title}
                  </h4>
                  <p>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal variant="up" delay={120} style={{ marginTop: '36px' }}>
            <Link to="/contact" className="btn btn-primary">
              Enroll With ASHIA Today
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
