import { motion } from 'framer-motion';
import './ArticleCard.css';

export default function ArticleCard({ article, variant = 'standard', delay = 0 }) {
  return (
    <motion.article
      className={`news-card news-card--${variant}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
    >
      <a href="#explore-news" className="news-card__image-wrap">
        <motion.img
          src={article.image}
          alt={article.title}
          className="news-card__image"
          loading="lazy"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
        {article.eventTag && <span className="news-card__event-tag">{article.eventTag}</span>}
      </a>

      <div className="news-card__body">
        <div className="news-card__meta">
          <a href="#explore-news" className="news-card__meta-cat">
            {article.type}
          </a>
          <span className="news-card__date">{article.date}</span>
        </div>

        <h3 className="news-card__title">
          <a href="#explore-news">{article.title}</a>
        </h3>

        <p className="news-card__excerpt">{article.excerpt}</p>
      </div>
    </motion.article>
  );
}
