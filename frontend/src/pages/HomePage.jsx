import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';

function SafeIcon({ src, alt }) {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <img
      src={imgSrc}
      alt={alt || ''}
      onError={() => {
        if (imgSrc !== '/assets/images/services.png') {
          setImgSrc('/assets/images/services.png');
        }
      }}
    />
  );
}

export default function HomePage() {
  const [data, setData] = useState(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('leadership');
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getPage('home')
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    if (!data?.slides?.length) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % data.slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [data]);

  if (error) {
    return (
      <div className="container section">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container section">
        <p>Loading Anambra State Health Insurance Agency...</p>
      </div>
    );
  }

  const currentSlide = data.slides[slideIdx] || data.slides[0];
  const currentTab =
    data.agencyTabs.tabs.find((t) => t.id === activeTab) || data.agencyTabs.tabs[0];

  return (
    <div>
      {/* Hero Slider */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${currentSlide.image})` }}
      >
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-kicker">{currentSlide.kicker}</div>
          <h1 className="hero-title">{currentSlide.title}</h1>
          <Link to={currentSlide.ctaPath} className="btn btn-primary">
            {currentSlide.ctaLabel}
          </Link>
        </div>

        <div className="hero-controls" aria-label="Slider navigation">
          {data.slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              className={`hero-dot ${idx === slideIdx ? 'active' : ''}`}
              onClick={() => setSlideIdx(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Quick Action Boxes */}
      <section className="quick-boxes">
        <div className="container">
          <div className="quick-boxes-grid">
            {data.quickBoxes.map((box) => (
              <Link key={box.title} to={box.path} className="quick-box">
                <SafeIcon src={box.icon} alt={box.title} />
                <div>
                  <h4>{box.title}</h4>
                  <p>{box.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Feature Cards */}
      <section className="section">
        <div className="container">
          <div className="features-grid">
            {data.featureCards.map((card) => (
              <Link key={card.title} to={card.path} className="feature-card">
                <div className="feature-icon">
                  <SafeIcon src={card.icon} alt={card.title} />
                </div>
                <h4>{card.title}</h4>
                <p>{card.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-kicker">{data.whoWeAre.kicker}</div>
          <h2 className="section-title">{data.whoWeAre.title}</h2>
          <p style={{ maxWidth: '860px', fontSize: '16px' }}>{data.whoWeAre.intro}</p>

          <div className="who-grid">
            <div className="info-panel">
              <h4>Vision</h4>
              <p>{data.whoWeAre.vision}</p>
            </div>
            <div className="info-panel">
              <h4>Mission</h4>
              <p>{data.whoWeAre.mission}</p>
            </div>
            <div className="info-panel">
              <h4>General Objective</h4>
              <p>{data.whoWeAre.objective}</p>
            </div>
            <div className="info-panel">
              <h4>{data.whoWeAre.aimTitle}</h4>
              <p>{data.whoWeAre.aimText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Locate a Provider & Pick a Health Plan */}
      <section className="section">
        <div className="container">
          <div className="split-cards">
            {data.providerAndPlan.map((item) => (
              <div key={item.title} className="split-card">
                <div className="split-card-icon">
                  <SafeIcon src={item.icon} alt={item.title} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p style={{ marginBottom: '16px' }}>{item.description}</p>
                  <Link to={item.path} className="btn btn-outline-green">
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Under Our Health Plans Include */}
      <section className="section plan-services-banner">
        <div className="container">
          <h3 className="section-title">{data.healthPlanServices.title}</h3>
          <div className="plan-services-cols">
            <ul className="plan-services-list">
              {data.healthPlanServices.column1.map((srv) => (
                <li key={srv}>{srv}</li>
              ))}
            </ul>
            <ul className="plan-services-list">
              {data.healthPlanServices.column2.map((srv) => (
                <li key={srv}>{srv}</li>
              ))}
            </ul>
          </div>
          <p style={{ opacity: 0.92, maxWidth: '760px', marginBottom: '24px' }}>
            {data.healthPlanServices.footnote}
          </p>
          <Link to={data.healthPlanServices.ctaPath} className="btn btn-primary">
            {data.healthPlanServices.ctaLabel}
          </Link>
        </div>
      </section>

      {/* Agency Tabs + 4 Highlights */}
      <section className="section" id="gallery">
        <div className="container">
          <h3 className="section-title">{data.agencyTabs.heading}</h3>

          <div className="tabs-header" role="tablist">
            {data.agencyTabs.tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tab.id === currentTab.id}
                className={`tab-btn ${tab.id === currentTab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="tab-panel" role="tabpanel">
            <h4 style={{ marginBottom: '8px' }}>{currentTab.title}</h4>
            <p style={{ margin: 0 }}>{currentTab.body}</p>
          </div>

          <div className="highlights-grid">
            {data.serviceHighlights.map((hl) => (
              <div key={hl.title} className="highlight-item">
                <SafeIcon src={hl.icon} alt={hl.title} />
                <h4>{hl.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section section-muted">
        <div className="container video-grid">
          <div>
            <div className="section-kicker">{data.videoSection.subtitle}</div>
            <h3 className="section-title">{data.videoSection.title}</h3>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
              <Link to={data.videoSection.ctaPath} className="btn btn-primary">
                {data.videoSection.ctaLabel}
              </Link>
              <a
                href={data.videoSection.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-green"
              >
                Watch on YouTube
              </a>
            </div>
          </div>

          <div className="video-frame">
            <iframe
              src={data.videoSection.youtubeEmbedUrl}
              title={data.videoSection.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ASHIA in the news */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '28px' }}>
            <h3 className="section-title" style={{ marginBottom: 0 }}>
              {data.inTheNews.heading}
            </h3>
            <Link to={data.inTheNews.ctaPath} className="btn btn-outline-green">
              {data.inTheNews.ctaLabel}
            </Link>
          </div>

          <div className="news-grid">
            {data.inTheNews.items.map((item) => (
              <article key={item.title} className="news-card">
                <div>
                  <div className="news-meta">ASHIA in the news</div>
                  <h4 style={{ marginTop: '8px' }}>{item.title}</h4>
                </div>
                <Link to="/blog" style={{ fontWeight: 700, fontSize: '13px' }}>
                  Read More →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
