import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './CookieBanner.css';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('terrapulse_cookies_accepted');
    if (!accepted) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('terrapulse_cookies_accepted', 'true');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cookie-banner"
          role="region"
          aria-label="Cookie notice"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container cookie-banner__inner">
            <p className="cookie-banner__text">
              We use essential cookies to enhance your browsing experience and analyse summit
              traffic. Read our{' '}
              <a href="#footer" className="cookie-banner__link">
                Cookie Policy
              </a>
              .
            </p>
            <button type="button" className="btn btn--white btn--small" onClick={handleAccept}>
              Accept and close
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
