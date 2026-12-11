import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { api } from '../api/client';
import PageBanner from '../components/PageBanner';

export default function FaqPage() {
  const [data, setData] = useState(null);
  const [openId, setOpenId] = useState(1);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.getPage('faq').then(setData).catch(console.error);
  }, []);

  if (!data) {
    return (
      <div className="container section">
        <p>Loading FAQs...</p>
      </div>
    );
  }

  const filtered = data.items.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <PageBanner title={data.title} crumb="FAQ" />

      <section className="section">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="section-kicker">Help Center</div>
          <h2 className="section-title">{data.subtitle}</h2>

          <div className="form-group" style={{ marginBottom: '28px' }}>
            <input
              type="search"
              className="form-control"
              placeholder="Search frequently asked questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="faq-item">
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>
                    {item.id}. {item.question}
                  </span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {isOpen && <div className="faq-answer faq-answer-animate">{item.answer}</div>}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <p>No FAQ items matched your search.</p>
          )}
        </div>
      </section>
    </div>
  );
}
