import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  FILTER_TYPES,
  YEAR_TAGS,
  POPULAR_TOPICS,
  FEATURED_ARTICLES,
} from '../data/siteData';
import './ExploreNews.css';

export default function ExploreNews({ searchQuery = '', onClearSearch }) {
  const [activeType, setActiveType] = useState('All');
  const [activeYear, setActiveYear] = useState('All');
  const [activeTopic, setActiveTopic] = useState('All');

  const filteredArticles = useMemo(() => {
    return FEATURED_ARTICLES.filter((item) => {
      const matchType = activeType === 'All' || item.type === activeType;
      const matchYear = activeYear === 'All' || item.year === activeYear;
      const matchTopic = activeTopic === 'All' || item.topics.includes(activeTopic);
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.topics.some((t) => t.toLowerCase().includes(q));

      return matchType && matchYear && matchTopic && matchSearch;
    });
  }, [activeType, activeYear, activeTopic, searchQuery]);

  const leadArticle = filteredArticles[0];
  const smallGridArticles = filteredArticles.slice(1, 5);

  return (
    <motion.section
      id="explore-news"
      className="explore-news"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container">
        <div className="explore-news__header">
          <motion.h2
            className="news-column__title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
          >
            Explore News &amp; Insights
          </motion.h2>

          <motion.div
            className="explore-news__filters"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="filter-group" role="tablist" aria-label="Filter by content type">
              {FILTER_TYPES.map((type) => (
                <motion.button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={activeType === type}
                  className={`tag-pill ${activeType === type ? 'is-active' : ''}`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveType(type)}
                >
                  {type}
                </motion.button>
              ))}
            </div>

            <div className="filter-group">
              <span className="filter-group__label">Year:</span>
              <motion.button
                type="button"
                className={`tag-pill ${activeYear === 'All' ? 'is-active' : ''}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveYear('All')}
              >
                All
              </motion.button>
              {YEAR_TAGS.map((yr) => (
                <motion.button
                  key={yr}
                  type="button"
                  className={`tag-pill ${activeYear === yr ? 'is-active' : ''}`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveYear(yr)}
                >
                  {yr}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="explore-news__topics"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.14 }}
          >
            <span className="explore-news__topics-label">Explore popular topics:</span>
            <div className="explore-news__topics-list">
              <motion.button
                type="button"
                className={`tag-pill ${activeTopic === 'All' ? 'is-active' : ''}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveTopic('All')}
              >
                All Topics
              </motion.button>
              {POPULAR_TOPICS.map((topic) => (
                <motion.button
                  key={topic}
                  type="button"
                  className={`tag-pill ${activeTopic === topic ? 'is-active' : ''}`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveTopic(topic === activeTopic ? 'All' : topic)}
                >
                  {topic}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {searchQuery && (
            <div className="explore-news__search-status">
              Showing results for <strong>“{searchQuery}”</strong>{' '}
              <button type="button" className="explore-news__clear" onClick={onClearSearch}>
                Clear search
              </button>
            </div>
          )}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="explore-news__empty">
            No articles match the selected filters. Try resetting a topic or year filter.
          </div>
        ) : (
          <div className="explore-split">
            {/* Left side: 1 big card + related paragraph below it */}
            {leadArticle && (
              <motion.article
                className="explore-split__big"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -4 }}
              >
                <a href="#latest-news" className="explore-split__big-media">
                  <motion.img
                    src={leadArticle.image}
                    alt={leadArticle.title}
                    className="explore-split__big-img"
                    loading="lazy"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.35 }}
                  />
                  {leadArticle.eventTag && (
                    <span className="news-card__event-tag">{leadArticle.eventTag}</span>
                  )}
                </a>

                <div className="explore-split__big-body">
                  <div className="news-card__meta">
                    <span className="news-card__meta-cat">{leadArticle.type}</span>
                    <span className="news-card__date">{leadArticle.date}</span>
                  </div>
                  <h3 className="explore-split__big-title">
                    <a href="#latest-news">{leadArticle.title}</a>
                  </h3>
                  <p className="explore-split__big-excerpt">{leadArticle.excerpt}</p>
                  {leadArticle.relatedParagraph && (
                    <p className="explore-split__big-related">{leadArticle.relatedParagraph}</p>
                  )}
                  <a href="#latest-news" className="editorial-item__link">
                    Read featured story <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.article>
            )}

            {/* Right side: 2 rows x 2 columns (4 small image + article + links) */}
            <div className="explore-split__small-grid">
              {smallGridArticles.map((item, idx) => (
                <motion.article
                  key={item.id}
                  className="explore-small-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: 0.08 * (idx + 1) }}
                  whileHover={{ y: -5 }}
                >
                  <a href="#latest-news" className="explore-small-card__media">
                    <motion.img
                      src={item.image}
                      alt={item.title}
                      className="explore-small-card__img"
                      loading="lazy"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.3 }}
                    />
                  </a>
                  <div className="explore-small-card__body">
                    <div className="news-card__meta">
                      <span className="news-card__meta-cat">{item.type}</span>
                      <span className="news-card__date">{item.date}</span>
                    </div>
                    <h3 className="explore-small-card__title">
                      <a href="#latest-news">{item.title}</a>
                    </h3>
                    <p className="explore-small-card__excerpt">{item.excerpt}</p>
                    <a href="#latest-news" className="explore-small-card__link">
                      Read article <ArrowUpRight size={14} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
}
