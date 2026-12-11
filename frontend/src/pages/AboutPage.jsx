import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import PageBanner from '../components/PageBanner';

export default function AboutPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.getPage('about').then(setData).catch(console.error);
  }, []);

  if (!data) {
    return (
      <div className="container section">
        <p>Loading About Us...</p>
      </div>
    );
  }

  return (
    <div>
      <PageBanner title="About Us" crumb="About" />

      <section className="section">
        <div className="container">
          <div className="section-kicker">Anambra State Health Insurance Agency</div>
          <h2 className="section-title">{data.title}</h2>
          <p style={{ maxWidth: '900px', fontSize: '16px' }}>{data.intro}</p>

          <div className="who-grid">
            <div className="info-panel">
              <h4>VISION</h4>
              <p>{data.vision}</p>
            </div>
            <div className="info-panel">
              <h4>MISSION</h4>
              <p>{data.mission}</p>
            </div>
            <div className="info-panel" style={{ gridColumn: '1 / -1' }}>
              <h4>GENERAL OBJECTIVE</h4>
              <p>{data.generalObjective}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section plan-services-banner">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <h3 style={{ marginBottom: '6px' }}>{data.appointmentBanner.title}</h3>
            <p style={{ margin: 0, opacity: 0.92 }}>{data.appointmentBanner.subtitle}</p>
          </div>
          <Link to="/contact" className="btn btn-primary">
            Book Appointment
          </Link>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <h2 className="section-title">ASHIA LEADERSHIP</h2>
          <div className="team-grid">
            {data.leadership.map((leader) => (
              <div key={leader.name} className="team-card" style={{ gridColumn: '1 / -1' }}>
                <h3 style={{ marginBottom: '8px' }}>{leader.name}</h3>
                <p style={{ margin: 0 }}>{leader.bio}</p>
              </div>
            ))}
          </div>

          <h2 className="section-title" style={{ marginTop: '48px' }}>
            MANAGEMENT TEAM
          </h2>
          <div className="team-grid">
            {data.managementTeam.map((member) => (
              <div key={member.name} className="team-card">
                <h3 style={{ fontSize: '19px', marginBottom: '6px' }}>{member.name}</h3>
                <div className="team-role">{member.role}</div>
                {member.bio !== member.role && <p style={{ margin: 0, fontSize: '14px' }}>{member.bio}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
