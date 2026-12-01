import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ArrowRight, MapPin } from 'lucide-react';
import { EVENT_INFO } from '../data/siteData';
import './Hero.css';

function calculateTimeLeft(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const totalMinutes = Math.floor(diff / 60000);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);

  const months = Math.floor(totalDays / 30);
  const days = totalDays % 30;
  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;

  return { months, days, hours, minutes };
}

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(EVENT_INFO.targetIsoDate));
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(EVENT_INFO.targetIsoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const countdownUnits = [
    { label: 'Months', value: timeLeft.months },
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
  ];

  return (
    <section id="top" className="hero">
      <div className="hero__video-wrapper">
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          poster={EVENT_INFO.heroPosterUrl}
        >
          <source src={EVENT_INFO.heroVideoUrl} type="video/mp4" />
        </video>
        <div className="hero__gradient" aria-hidden="true" />
      </div>

      <div className="container hero__content">
        <div className="hero__main">
          <motion.div
            className="hero__eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="hero__badge">{EVENT_INFO.tagline}</span>
          </motion.div>

          <h1 className="hero__heading">
            <motion.span
              style={{ display: 'block' }}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
            >
              {EVENT_INFO.heroHeadlineLine1}
            </motion.span>
            <motion.span
              style={{ display: 'block' }}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
            >
              {EVENT_INFO.heroHeadlineLine2}
            </motion.span>
          </h1>

          <motion.p
            className="hero__subtext"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            {EVENT_INFO.heroSubtext}
          </motion.p>

          <motion.div
            className="hero__meta-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <div className="hero__date-block">
              <span className="hero__date-days">{EVENT_INFO.dates}</span>
              <div className="hero__date-month-year">
                <span>{EVENT_INFO.month}</span>
                <span>{EVENT_INFO.year}</span>
              </div>
            </div>

            <div className="hero__venue-block">
              <strong>
                {EVENT_INFO.brandName} {EVENT_INFO.year}
              </strong>
              <span>
                <MapPin size={15} /> {EVENT_INFO.venue}, {EVENT_INFO.city}
              </span>
            </div>
          </motion.div>

          <motion.div
            className="hero__cta-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <motion.a
              href="#newsletter"
              className="btn btn--event btn--wide"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Get Tickets Now <ArrowRight size={18} />
            </motion.a>
            <motion.button
              type="button"
              className="btn btn--border-white"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setVideoModalOpen(true)}
            >
              <Play size={16} fill="currentColor" /> Play full video
            </motion.button>
          </motion.div>
        </div>

        <motion.aside
          className="hero__countdown-box"
          aria-label="Countdown to summit"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.5 }}
          whileHover={{ y: -4 }}
        >
          <span className="hero__countdown-title">Countdown to {EVENT_INFO.city}</span>
          <div className="hero__countdown-grid">
            {countdownUnits.map((unit) => (
              <div key={unit.label} className="hero__countdown-unit">
                <span className="hero__countdown-num">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="hero__countdown-label">{unit.label}</span>
              </div>
            ))}
          </div>
        </motion.aside>
      </div>

      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            className="video-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Summit promo video"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="video-modal__backdrop" onClick={() => setVideoModalOpen(false)} />
            <motion.div
              className="video-modal__content"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <button
                type="button"
                className="video-modal__close"
                aria-label="Close video"
                onClick={() => setVideoModalOpen(false)}
              >
                <X size={26} />
              </button>
              <video className="video-modal__player" controls autoPlay playsInline>
                <source src={EVENT_INFO.promoVideoUrl} type="video/mp4" />
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
