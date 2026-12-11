import { useEffect, useState } from 'react';
import { api } from '../api/client';
import PageBanner from '../components/PageBanner';

export default function PrivacyPolicyPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.getPage('privacy-policy').then(setData).catch(console.error);
  }, []);

  if (!data) {
    return (
      <div className="container section">
        <p>Loading Privacy Policy...</p>
      </div>
    );
  }

  return (
    <div>
      <PageBanner title={data.title} crumb="Privacy Policy" />

      <section className="section">
        <div className="container" style={{ maxWidth: '880px' }}>
          {data.sections.map((sec) => (
            <div key={sec.heading} style={{ marginBottom: '28px' }}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
