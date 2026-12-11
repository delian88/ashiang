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

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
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
