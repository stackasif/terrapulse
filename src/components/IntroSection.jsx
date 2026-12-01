import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { INTRO_SECTION_DATA } from '../data/siteData';
import './IntroSection.css';

export default function IntroSection() {
  return (
    <motion.section
      id="intro"
      className="intro-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container intro-section__grid">
        <motion.div
          className="intro-section__media"
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.img
            src={INTRO_SECTION_DATA.image}
            alt={INTRO_SECTION_DATA.imageAlt}
            className="intro-section__image"
            loading="lazy"
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>

        <motion.div
          className="intro-section__content"
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="intro-section__eyebrow">{INTRO_SECTION_DATA.eyebrow}</span>
          <h2 className="intro-section__heading">{INTRO_SECTION_DATA.heading}</h2>
          <p className="intro-section__body">{INTRO_SECTION_DATA.paragraph}</p>
          <motion.a
            href="#editorial-spotlight"
            className="btn btn--event"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {INTRO_SECTION_DATA.ctaLabel} <ArrowRight size={17} />
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  );
}
