import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import SiteLayout from './components/SiteLayout';
import HomePage from './pages/HomePage';
import AchievementPage from './pages/AchievementPage';
import EventsPage from './pages/EventsPage';
import AboutPage from './pages/AboutPage';
import ForYouPage from './pages/ForYouPage';
import ContactPage from './pages/ContactPage';

const seoByPath = {
  '/': {
    title: 'ARICT IT Society | Engineering the Future of IT',
    description:
      'Discover the ARICT IT Society community, technical events, achievements, and opportunities to collaborate.',
  },
  '/achievement': {
    title: 'Achievements | ARICT IT Society',
    description:
      'Explore ARICT IT Society milestones, hackathon wins, research highlights, and community growth timeline.',
  },
  '/events': {
    title: 'Events | ARICT IT Society',
    description:
      'Browse upcoming workshops, lectures, and social sessions hosted by ARICT IT Society.',
  },
  '/about-us': {
    title: 'About Us | ARICT IT Society',
    description:
      'Meet the ARICT IT Society executive team and learn about our mission to advance engineering excellence.',
  },
  '/for-you': {
    title: 'For You | ARICT IT Society',
    description:
      'Access member-focused resources, registrations, and personalized updates in the ARICT command center.',
  },
  '/contact': {
    title: 'Contact | ARICT IT Society',
    description:
      'Send secure inquiries to ARICT IT Society for partnerships, sponsorships, and member support.',
  },
};

function RestoreRedirect() {
  useEffect(() => {
    const redirect = sessionStorage.getItem('gh_redirect');
    if (!redirect) return;
    sessionStorage.removeItem('gh_redirect');
    window.history.replaceState(null, '', redirect);
  }, []);

  return null;
}

function SeoManager() {
  const location = useLocation();

  useEffect(() => {
    const seo = seoByPath[location.pathname] || seoByPath['/'];
    const baseUrl = window.location.origin;
    const canonicalUrl = `${baseUrl}${import.meta.env.BASE_URL.replace(/\/$/, '')}${location.pathname === '/' ? '' : location.pathname}`;

    document.title = seo.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', seo.description);
    }

    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', seo.title);
    }

    const ogDescriptionTag = document.querySelector('meta[property="og:description"]');
    if (ogDescriptionTag) {
      ogDescriptionTag.setAttribute('content', seo.description);
    }

    const twitterTitleTag = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitleTag) {
      twitterTitleTag.setAttribute('content', seo.title);
    }

    const twitterDescriptionTag = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescriptionTag) {
      twitterDescriptionTag.setAttribute('content', seo.description);
    }

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', canonicalUrl);
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <RestoreRedirect />
      <SeoManager />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/achievement" element={<AchievementPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/for-you" element={<ForYouPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}
