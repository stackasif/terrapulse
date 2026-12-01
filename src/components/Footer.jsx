import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { EVENT_INFO, NAV_ITEMS } from '../data/siteData';
import './Footer.css';

export default function Footer() {
  return (
    <motion.footer
      id="footer"
      className="footer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container">
        <div className="footer__top">
          <div className="footer__organiser">
            <span className="footer__powered">Powered by</span>
            <strong className="footer__org-name">{EVENT_INFO.organiser}</strong>
          </div>

          <div className="footer__badges">
            <span className="footer__badge">WCAG 2.1 AA Aligned</span>
            <span className="footer__badge">Sustainable Event Certified</span>
          </div>
        </div>

        <div className="footer__middle">
          <nav className="footer__nav" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.label} href={item.href} className="footer__nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer__socials" aria-label="Social links">
            <motion.a
              href="#footer"
              aria-label="Facebook"
              className="footer__social-link"
              whileHover={{ y: -3, scale: 1.08 }}
            >
              <Facebook size={18} />
            </motion.a>
            <motion.a
              href="#footer"
              aria-label="Instagram"
              className="footer__social-link"
              whileHover={{ y: -3, scale: 1.08 }}
            >
              <Instagram size={18} />
            </motion.a>
            <motion.a
              href="#footer"
              aria-label="LinkedIn"
              className="footer__social-link"
              whileHover={{ y: -3, scale: 1.08 }}
            >
              <Linkedin size={18} />
            </motion.a>
            <motion.a
              href="#footer"
              aria-label="YouTube"
              className="footer__social-link"
              whileHover={{ y: -3, scale: 1.08 }}
            >
              <Youtube size={18} />
            </motion.a>
          </div>
        </div>

        <div className="footer__legal-row">
          <a href="#footer">Privacy Policy</a>
          <a href="#footer">Terms of Use</a>
          <a href="#footer">Cookie Policy</a>
          <a href="#footer">Collection Statement</a>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2027 {EVENT_INFO.brandName} — {EVENT_INFO.organiser}. All rights reserved.
          </p>
          <p className="footer__disclaimer">
            Acknowledgement of Country: {EVENT_INFO.brandName} acknowledges the Traditional
            Custodians of the lands on which we gather across Australia, including the Wurundjeri
            Woi-wurrung and Bunurong peoples of the Kulin Nation in Melbourne, and pays respect to
            Elders past and present.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
