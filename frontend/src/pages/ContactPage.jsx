import { useEffect, useState } from 'react';
import { api } from '../api/client';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';

export default function ContactPage({ mode = 'contact' }) {
  const [data, setData] = useState(null);
  const [lgaFilter, setLgaFilter] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: mode === 'appointment' ? 'Appointment Request' : 'General Inquiry',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.getPage('contact').then(setData).catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await api.submitContact({ ...form, type: mode });
      setStatus({ type: 'success', message: res.message });
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: mode === 'appointment' ? 'Appointment Request' : 'General Inquiry',
        message: '',
      });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  if (!data) {
    return (
      <div className="container section">
        <p>Loading Contact Information...</p>
      </div>
    );
  }

  const points = data.registrationPoints.filter((pt) => {
    const q = lgaFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      pt.facility.toLowerCase().includes(q) ||
      pt.lga.toLowerCase().includes(q) ||
      pt.officer.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <PageBanner
        title={mode === 'appointment' ? 'Appointments & Timetable' : data.title}
        crumb={mode === 'appointment' ? 'Appointment' : 'Contact'}
      />

      <section className="section">
        <div className="container contact-grid">
          <Reveal variant="left">
            <div className="section-kicker">Reach ASHIA</div>
            <h2 className="section-title">{data.title}</h2>
            <p>{data.subtitle}</p>

            <div className="info-panel" style={{ marginBottom: '18px' }}>
              <h4>Office address:</h4>
              {data.officeAddressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="info-panel" style={{ marginBottom: '18px' }}>
              <h4>Mail us:</h4>
              <p>{data.emailsText}</p>
            </div>

            <div className="info-panel" style={{ marginBottom: '18px' }}>
              <h4>Call us:</h4>
              <p>{data.phoneText}</p>
            </div>

            <div className="info-panel">
              <h4>Opening Hours</h4>
              {data.openingHours.map((oh) => (
                <p key={oh.days}>
                  <strong>{oh.days}:</strong> {oh.hours}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal variant="right" delay={120} className="info-panel" style={{ borderLeft: 'none', borderTop: '4px solid var(--ashia-green)' }}>
            <h3 style={{ marginBottom: '18px' }}>
              {mode === 'appointment' ? 'Make an Appointment' : 'Send Us a Message'}
            </h3>

            {status.message && (
              <div className={`alert ${status.type === 'success' ? 'alert-success' : 'alert-error'}`}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name">Full Name *</label>
                <input
                  id="contact-name"
                  className="form-control"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-control"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  className="form-control"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  className="form-control"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  rows="5"
                  className="form-control"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Sending...' : 'Submit Request'}
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="section section-muted">
        <Reveal variant="up" className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '22px' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              {data.registrationPointsTitle}
            </h2>
            <input
              type="search"
              className="form-control"
              style={{ maxWidth: '320px' }}
              placeholder="Filter by facility, officer, or LGA..."
              value={lgaFilter}
              onChange={(e) => setLgaFilter(e.target.value)}
            />
          </div>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Registration Point / Facility</th>
                  <th>Desk Officer</th>
                  <th>Phone</th>
                  <th>Local Government Area (LGA)</th>
                </tr>
              </thead>
              <tbody>
                {points.map((pt) => (
                  <tr key={pt.facility}>
                    <td><strong>{pt.facility}</strong></td>
                    <td>{pt.officer}</td>
                    <td>{pt.phone}</td>
                    <td>{pt.lga}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
