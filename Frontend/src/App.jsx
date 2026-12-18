import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { SvgDefs } from './components/Icons.jsx';
import useReveal from './hooks/useReveal.js';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import ServicesIndex from './pages/ServicesIndex.jsx';
import ServicePage from './pages/ServicePage.jsx';
import Leadership from './pages/Leadership.jsx';
import Experience from './pages/Experience.jsx';
import Insights from './pages/Insights.jsx';
import Contact from './pages/Contact.jsx';
import { Privacy, Terms } from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';

function Shell() {
  const { pathname, hash } = useLocation();
  useReveal(pathname);

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <SvgDefs />
      <Header />
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesIndex />} />
          <Route path="/services/india-market-entry" element={<Navigate to="/india-operations" replace />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/india-operations" element={<ServicePage slug="india-market-entry" />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/work" element={<Navigate to="/experience" replace />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
