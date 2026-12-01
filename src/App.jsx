import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import CookieBanner from './components/CookieBanner';
import Header from './components/Header';
import Hero from './components/Hero';
import IntroSection from './components/IntroSection';
import EditorialSpotlight from './components/EditorialSpotlight';
import ExploreNews from './components/ExploreNews';
import LatestNews from './components/LatestNews';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <MotionConfig reducedMotion="user">
      <div className="skip-links">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <a href="#main-nav" className="skip-link">
          Skip to navigation
        </a>
      </div>

      <Header onSearchSubmit={setSearchQuery} />

      <main id="main-content">
        <Hero />
        <IntroSection />
        <EditorialSpotlight />
        <ExploreNews searchQuery={searchQuery} onClearSearch={() => setSearchQuery('')} />
        <LatestNews />
        <NewsletterSection />
      </main>

      <Footer />
      <CookieBanner />
    </MotionConfig>
  );
}
