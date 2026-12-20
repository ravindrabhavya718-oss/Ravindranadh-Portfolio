import { motion, useReducedMotion } from 'framer-motion';
import { LANGUAGES, PROFILE } from '../data/portfolioData';
import './AboutSection.css';

const EASE = [0.22, 1, 0.36, 1];

const PROFILE_DETAILS = [
  { label: 'Current Study', value: PROFILE.studyStatus },
  { label: 'College', value: PROFILE.college },
  { label: 'Location', value: PROFILE.location },
  { label: 'Nationality', value: PROFILE.nationality },
  { label: 'Date of Birth', value: PROFILE.dateOfBirth },
  { label: "Father's Name", value: PROFILE.fatherName },
  { label: 'Languages', value: LANGUAGES.join(' · ') },
];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const revealProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section id="about" className="section-ivory about-section" tabIndex={-1}>
      <div className="container">
        <div className="about-grid">
          <motion.div className="about-aside" {...revealProps(0)}>
            <div className="section-eyebrow">
              <span className="section-eyebrow-rule" aria-hidden="true" />
              <span>01 / About</span>
            </div>
            <h2 className="section-heading">
              About <em>Me</em>
            </h2>

            <dl className="about-meta-list">
              {PROFILE_DETAILS.map((detail) => (
                <div className="about-meta-item" key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <div className="about-main">
            <motion.div className="about-quote-block" {...revealProps(0.12)}>
              <span className="about-quote-label">Career Objective</span>
              <blockquote className="about-objective">
                “{PROFILE.careerObjective}”
              </blockquote>
            </motion.div>

            <motion.div className="about-pillars" {...revealProps(0.22)}>
              <div className="about-pillar">
                <h3 className="about-pillar-title">Security &amp; Systems</h3>
                <p className="about-pillar-body">
                  Pursuing a B.Tech in Cyber Security and building technical knowledge through
                  coursework, practice, and continuous learning.
                </p>
              </div>
              <div className="about-pillar">
                <h3 className="about-pillar-title">Curiosity in Progress</h3>
                <p className="about-pillar-body">
                  Interested in programming, artificial intelligence, and the ideas shaping
                  emerging technologies.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
