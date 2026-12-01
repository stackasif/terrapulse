import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LATEST_ARTICLES, CONTRIBUTORS } from '../data/siteData';
import './LatestNews.css';

export default function LatestNews() {
  return (
    <motion.section
      id="latest-news"
      className="latest-news"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container">
        <div className="latest-news__layout">
          {/* Left 2/3: Latest news and insights (4 rows, 1/3 image + 2/3 long text & link) */}
          <div className="latest-news__main">
            <motion.h2
              className="news-column__title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55 }}
            >
              Latest news and insights
            </motion.h2>

            <div className="latest-news__rows">
              {LATEST_ARTICLES.map((article, idx) => (
                <motion.article
                  key={article.id}
                  className="news-row"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: 0.08 * (idx + 1) }}
                  whileHover={{ x: 4 }}
                >
                  <a href="#explore-news" className="news-row__media">
                    <motion.img
                      src={article.image}
                      alt={article.title}
                      className="news-row__img"
                      loading="lazy"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.3 }}
                    />
                  </a>

                  <div className="news-row__body">
                    <div className="news-card__meta">
                      <span className="news-card__meta-cat">{article.type}</span>
                      <span className="news-card__date">{article.date}</span>
                    </div>
                    <h3 className="news-row__title">
                      <a href="#explore-news">{article.title}</a>
                    </h3>
                    <p className="news-row__excerpt">{article.excerpt}</p>
                    <a href="#explore-news" className="editorial-item__link">
                      Read full story <ArrowUpRight size={15} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.div
              className="latest-news__cta"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <motion.a
                href="#explore-news"
                className="btn btn--border-dark"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                More news and insights <ArrowRight size={16} />
              </motion.a>
            </motion.div>
          </div>

          {/* Right 1/3: Contributors list inside the same section */}
          <aside id="contributors" className="contributors-sidebar">
            <motion.h2
              className="news-column__title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55 }}
            >
              Contributors
            </motion.h2>

            <div className="contributors-sidebar__list">
              {CONTRIBUTORS.map((person, idx) => (
                <motion.article
                  key={person.id}
                  className="contributor-mini"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.08 * (idx + 1) }}
                  whileHover={{ x: 4 }}
                >
                  <a href="#contributors" className="contributor-mini__avatar-wrap">
                    <motion.img
                      src={person.avatar}
                      alt={person.name}
                      className="contributor-mini__avatar"
                      loading="lazy"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.25 }}
                    />
                  </a>
                  <div className="contributor-mini__info">
                    <h3 className="contributor-mini__name">
                      <a href="#contributors">{person.name}</a>
                    </h3>
                    <p className="contributor-mini__role">{person.role}</p>
                    <span className="contributor-mini__location">{person.location}</span>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.a
              href="#newsletter"
              className="btn btn--border-dark btn--small contributors-sidebar__btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              See all contributors <ArrowRight size={15} />
            </motion.a>
          </aside>
        </div>
      </div>
    </motion.section>
  );
}
