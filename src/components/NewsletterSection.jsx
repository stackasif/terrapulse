import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { SECTORS, INDUSTRIES, COUNTRIES } from '../data/siteData';
import './NewsletterSection.css';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  organisation: '',
  sector: '',
  industry: '',
  country: 'Australia',
  state: '',
  eventUpdates: true,
  newsletter: true,
  privacyConsent: false,
};

export default function NewsletterSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.firstName.trim()) nextErrors.firstName = 'First name is required.';
    if (!form.lastName.trim()) nextErrors.lastName = 'Last name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.country) nextErrors.country = 'Please select your country.';
    if (!form.privacyConsent) nextErrors.privacyConsent = 'Privacy consent is required.';
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  return (
    <motion.section
      id="newsletter"
      className="subscribe-bar"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container--thin">
        <div className="subscribe-bar__header">
          <motion.h2
            className="subscribe-bar__heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
          >
            Stay ahead of Asia-Pacific agrifood innovation
          </motion.h2>
          <motion.p
            className="subscribe-bar__subtext"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            Receive speaker announcements, early-bird ticket releases, and sector briefings straight
            to your inbox.
          </motion.p>
        </div>

        {submitted ? (
          <motion.div
            className="subscribe-bar__success"
            role="status"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <CheckCircle2 size={28} />
            <div>
              <strong>Great! You have successfully subscribed to TerraPulse 2027 updates.</strong>
              <p>
                We’ve registered <span>{form.email}</span> for summit briefings and Melbourne 2027
                ticket alerts.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            className="subscribe-form"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="subscribe-form__grid">
              <div className="form-field">
                <label htmlFor="firstName">First name *</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
                {errors.firstName && <span className="form-error">{errors.firstName}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="lastName">Last name *</label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
                {errors.lastName && <span className="form-error">{errors.lastName}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="mobile">Mobile</label>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  autoComplete="tel"
                  value={form.mobile}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="organisation">Organisation</label>
                <input
                  id="organisation"
                  name="organisation"
                  type="text"
                  autoComplete="organization"
                  value={form.organisation}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="sector">Sector</label>
                <select id="sector" name="sector" value={form.sector} onChange={handleChange}>
                  <option value="">Select sector</option>
                  {SECTORS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="industry">Industry</label>
                <select id="industry" name="industry" value={form.industry} onChange={handleChange}>
                  <option value="">Select industry</option>
                  {INDUSTRIES.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="country">Country *</label>
                <select
                  id="country"
                  name="country"
                  autoComplete="country-name"
                  value={form.country}
                  onChange={handleChange}
                  required
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.country && <span className="form-error">{errors.country}</span>}
              </div>

              <div className="form-field form-field--full">
                <label htmlFor="state">State / Territory</label>
                <input
                  id="state"
                  name="state"
                  type="text"
                  autoComplete="address-level1"
                  placeholder="e.g. Victoria"
                  value={form.state}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="subscribe-form__checks">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="eventUpdates"
                  checked={form.eventUpdates}
                  onChange={handleChange}
                />
                <span>Send me TerraPulse 2027 speaker &amp; ticket updates</span>
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="newsletter"
                  checked={form.newsletter}
                  onChange={handleChange}
                />
                <span>Subscribe to monthly Asia-Pacific Agrifood Insights</span>
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="privacyConsent"
                  checked={form.privacyConsent}
                  onChange={handleChange}
                />
                <span>
                  I agree to the{' '}
                  <a href="#footer" className="inline-link">
                    Privacy Policy
                  </a>{' '}
                  and{' '}
                  <a href="#footer" className="inline-link">
                    Collection Statement
                  </a>{' '}
                  *
                </span>
              </label>
              {errors.privacyConsent && <span className="form-error">{errors.privacyConsent}</span>}
            </div>

            <motion.button
              type="submit"
              className="btn btn--white btn--wide"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Subscribe to Updates
            </motion.button>
          </motion.form>
        )}
      </div>
    </motion.section>
  );
}
