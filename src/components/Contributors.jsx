import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CONTRIBUTORS } from '../data/siteData';
import './Contributors.css';

export default function Contributors() {
  return (
    <motion.section
      id="contributors"
      className="contributors"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container">
        <div className="contributors__header">
          <motion.h2
            className="news-column__title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
          >
            Featured Contributors &amp; Speakers
          </motion.h2>
        </div>

        <div className="contributors__grid">
          {CONTRIBUTORS.map((person, idx) => (
            <motion.article
              key={person.id}
              className="contributor-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 * (idx + 1), ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, boxShadow: '0 14px 30px rgba(26, 28, 28, 0.08)' }}
            >
              <a href="#contributors" className="contributor-card__avatar-wrap">
                <motion.img
                  src={person.avatar}
                  alt={person.name}
                  className="contributor-card__avatar"
                  loading="lazy"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                />
              </a>
              <h3 className="contributor-card__name">
                <a href="#contributors">{person.name}</a>
              </h3>
              <p className="contributor-card__role">{person.role}</p>
              <span className="contributor-card__location">{person.location}</span>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="contributors__cta"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.a
            href="#newsletter"
            className="btn btn--border-dark"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            See all contributors <ArrowRight size={16} />
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  );
}
