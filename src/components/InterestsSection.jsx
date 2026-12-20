import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CAREER_INTERESTS } from '../data/portfolioData';
import './InterestsSection.css';

const EASE = [0.22, 1, 0.36, 1];

export function InterestsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="interests" className="section-ivory interests-section" tabIndex={-1}>
      <div className="container">
        <div className="interests-layout">
          <div className="interests-intro">
            <div className="section-eyebrow">
              <span className="section-eyebrow-rule" aria-hidden="true" />
              <span>06 / Future Focus</span>
            </div>
            <h2 className="section-heading">
              Areas of <em>Interest</em>
            </h2>
            <p className="interests-lead">
              Areas I’m curious about and motivated to explore as I continue learning.
            </p>
          </div>

          <ul className="interests-list">
            {CAREER_INTERESTS.map((interest, idx) => (
              <motion.li
                key={interest.index}
                className={`interest-item${interest.featured ? ' is-featured' : ''}`}
                {...(prefersReducedMotion
                  ? {}
                  : {
                      initial: { opacity: 0, y: 18 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, amount: 0.25 },
                      transition: { duration: 0.55, delay: idx * 0.06, ease: EASE },
                    })}
              >
                <span className="interest-index">{interest.index}</span>
                <div className="interest-copy">
                  <h3 className="interest-title">{interest.title}</h3>
                  <p className="interest-note">{interest.note}</p>
                </div>
                {interest.featured && (
                  <a href="#connect" className="interest-action">
                    <span>Get in Touch</span>
                    <ArrowUpRight size={16} strokeWidth={1.85} aria-hidden="true" />
                  </a>
                )}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
