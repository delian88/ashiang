import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { api } from './api/client';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import BenefitsPage from './pages/BenefitsPage';
import FaqPage from './pages/FaqPage';
import BlogPage from './pages/BlogPage';
import PostDetailPage from './pages/PostDetailPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';

const ROUTE_META = {
  '/': {
    title: 'Anambra State Health Insurance Agency (ASHIA) – Official Website',
    description:
      'Official website of the Anambra State Health Insurance Agency (ASHIA). Affordable, accessible, and quality health insurance coverage across over 500 accredited hospitals in Anambra State.',
  },
  '/aboutus': {
    title: 'About Us – Anambra State Health Insurance Agency (ASHIA)',
    description:
      'Learn about ASHIA’s vision, mission, general objective, leadership, and management team driving Universal Health Coverage in Anambra State.',
  },
  '/services': {
    title: 'Services – Anambra State Health Insurance Agency (ASHIA)',
    description:
      'Explore healthcare services provided by ASHIA-accredited partner hospitals across Anambra State.',
  },
  '/benefits': {
    title: 'Benefits – Anambra State Health Insurance Agency (ASHIA)',
    description:
      'Discover financial coverage, cashless claim services, maternity benefits, and preventive healthcare benefits of joining ASHIA.',
  },
  '/faq': {
    title: 'Frequently Asked Questions – Anambra State Health Insurance Agency (ASHIA)',
    description:
      'Answers to frequently asked questions about ASHIA registration, dependants, accredited providers, claims, and coverage.',
  },
  '/blog': {
    title: 'News & Blog – Anambra State Health Insurance Agency (ASHIA)',
    description:
      'Latest ASHIA news, bulletins, announcements, adoption model updates, and healthcare publications.',
  },
  '/contact': {
    title: 'Contact & Registration Points – Anambra State Health Insurance Agency (ASHIA)',
    description:
      'Contact ASHIA in Awka or find an ASHIA registration point and desk officer in your Local Government Area across Anambra State.',
  },
  '/timetable': {
    title: 'Appointments & Hours – Anambra State Health Insurance Agency (ASHIA)',
    description:
      'ASHIA office hours, appointment requests, and accredited provider support schedules.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy – Anambra State Health Insurance Agency (ASHIA)',
    description: 'Privacy policy for the Anambra State Health Insurance Agency (ASHIA) website.',
  },
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const meta = ROUTE_META[pathname] || ROUTE_META['/'];
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
  }, [pathname]);
  return null;
}

export default function App() {
  const [site, setSite] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);
  const location = useLocation();

  useEffect(() => {
    api.getSite().then(setSite).catch(console.error);
    api
      .getPosts({ limit: 3 })
      .then((res) => setRecentPosts(res.posts || []))
      .catch(console.error);
  }, []);

  return (
    <div className="app-shell">
      <ScrollToTop />
      <Header site={site} />
      <main key={location.pathname} className="page-transition">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/aboutus" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/benefits" element={<BenefitsPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<PostDetailPage />} />
          <Route path="/contact" element={<ContactPage mode="contact" />} />
          <Route path="/contact2" element={<ContactPage mode="appointment" />} />
          <Route path="/timetable" element={<ContactPage mode="appointment" />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer site={site} recentPosts={recentPosts} />
    </div>
  );
}
