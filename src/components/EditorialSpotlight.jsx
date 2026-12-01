import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EDITORIAL_SPOTLIGHT_DATA } from '../data/siteData';
import './EditorialSpotlight.css';

export default function EditorialSpotlight() {
  return (
    <motion.section
      id="editorial-spotlight"
      className="editorial-spotlight"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container">
        <motion.h2
          className="news-column__title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          {EDITORIAL_SPOTLIGHT_DATA.sectionTitle}
        </motion.h2>

        <div className="editorial-spotlight__grid">
          {/* Left side: Articles with clickable links */}
          <div className="editorial-spotlight__articles">
            {EDITORIAL_SPOTLIGHT_DATA.articles.map((item, idx) => (
              <motion.article
                key={item.id}
                className="editorial-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.1 * (idx + 1) }}
                whileHover={{ x: 6 }}
              >
                <div className="editorial-item__meta">
                  <span className="editorial-item__cat">{item.category}</span>
                  <span className="editorial-item__date">{item.date}</span>
                </div>
                <h3 className="editorial-item__title">
                  <a href="#explore-news">{item.title}</a>
                </h3>
                <p className="editorial-item__excerpt">{item.excerpt}</p>
                <a href="#explore-news" className="editorial-item__link">
                  {item.linkLabel} <ArrowUpRight size={16} />
                </a>
              </motion.article>
            ))}
          </div>

          {/* Right side: Tall vertical image */}
          <motion.div
            className="editorial-spotlight__media"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.img
              src={EDITORIAL_SPOTLIGHT_DATA.verticalImage}
              alt={EDITORIAL_SPOTLIGHT_DATA.verticalImageAlt}
              className="editorial-spotlight__image"
              loading="lazy"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.4 }}
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
