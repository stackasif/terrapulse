import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { EVENT_INFO, NAV_ITEMS } from '../data/siteData';
import './Header.css';

export default function Header({ onSearchSubmit }) {
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openDropdown, setOpenDropdown] = useState(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 140 && currentY > lastScrollY.current) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchForm = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchQuery);
    }
    setSearchOpen(false);
    const el = document.getElementById('explore-news');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        className="header--main"
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 18 }}
      >
        <div className="container header__inner">
          <motion.a
            href="#top"
            className="header__logo"
            aria-label={`${EVENT_INFO.brandName} Home`}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.15 }}
          >
            <span className="header__logo-mark" aria-hidden="true">TP</span>
            <span className="header__logo-text">
              {EVENT_INFO.brandName}
              <span className="header__logo-year">{EVENT_INFO.year}</span>
            </span>
          </motion.a>

          <motion.nav
            id="main-nav"
            className="header__nav"
            aria-label="Primary navigation"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 80 }}
          >
            <ul className="header__menu">
              {NAV_ITEMS.map((item) => (
                <li
                  key={item.label}
                  className={`header__menu-item ${item.children ? 'has-dropdown' : ''}`}
                  onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                  onMouseLeave={() => item.children && setOpenDropdown(null)}
                >
                  <a href={item.href} className="header__link">
                    <span>{item.label}</span>
                    {item.children && <ChevronDown size={15} className="header__chevron" />}
                  </a>

                  <AnimatePresence>
                    {item.children && openDropdown === item.label && (
                      <motion.ul
                        className="header__dropdown is-open"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                      >
                        {item.children.map((sub) => (
                          <li key={sub.label}>
                            <a href={sub.href} className="header__dropdown-link">
                              {sub.label}
                            </a>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </motion.nav>

          <div className="header__actions">
            <motion.button
              type="button"
              className="header__icon-btn"
              aria-label="Open search"
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setSearchOpen(true)}
            >
              <Search size={20} />
            </motion.button>

            <motion.a
              href="#newsletter"
              className="btn btn--event btn--small header__cta"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Early-Bird Tickets
            </motion.a>

            <button
              type="button"
              className="header__mobile-toggle"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer with AnimatePresence */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-drawer__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className="mobile-drawer__top">
                <span className="mobile-drawer__title">
                  {EVENT_INFO.brandName} {EVENT_INFO.year}
                </span>
                <button
                  type="button"
                  className="header__icon-btn"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <X size={24} />
                </button>
              </div>
              <ul className="mobile-drawer__list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label} className="mobile-drawer__item">
                    <a
                      href={item.href}
                      className="mobile-drawer__link"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </a>
                    {item.children && (
                      <ul className="mobile-drawer__sublist">
                        {item.children.map((sub) => (
                          <li key={sub.label}>
                            <a
                              href={sub.href}
                              className="mobile-drawer__sublink"
                              onClick={() => setMobileOpen(false)}
                            >
                              {sub.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <a
                href="#newsletter"
                className="btn btn--event mobile-drawer__cta"
                onClick={() => setMobileOpen(false)}
              >
                Early-Bird Tickets <ArrowRight size={16} />
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="search-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Search site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <motion.div
              className="container search-overlay__inner"
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <form onSubmit={handleSearchForm} className="search-overlay__form">
                <input
                  type="search"
                  className="search-overlay__input"
                  placeholder="Search insights, topics, robotics, soil carbon..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn btn--event">
                  Search
                </button>
              </form>
              <button
                type="button"
                className="search-overlay__close"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <X size={28} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
