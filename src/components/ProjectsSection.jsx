import { motion, useReducedMotion } from 'framer-motion';
import { Calculator, Leaf, Route } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import './ProjectsSection.css';

const EASE = [0.22, 1, 0.36, 1];
const PROJECT_ICONS = {
  calculator: Calculator,
  route: Route,
  leaf: Leaf,
};

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="section-ivory projects-section" tabIndex={-1}>
      <div className="container">
        <div className="projects-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-rule" aria-hidden="true" />
            <span>04 / Selected Coursework</span>
          </div>
          <h2 className="section-heading">
            Academic <em>Projects</em>
          </h2>
          <p className="projects-intro">
            A few student projects exploring practical ideas across engineering, campus life, and
            laboratory learning.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => {
            const ProjectIcon = PROJECT_ICONS[project.icon];

            return (
              <motion.article
                key={project.index}
                className="project-card"
                tabIndex={0}
                aria-label={`${project.title}. ${project.description}`}
                {...(prefersReducedMotion
                  ? {}
                  : {
                      initial: { opacity: 0, y: 22 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, amount: 0.2 },
                      transition: { duration: 0.65, delay: index * 0.09, ease: EASE },
                    })}
              >
                <div className="project-card-top">
                  <span className="project-index">{project.index}</span>
                  <span className="project-type">Academic Project</span>
                </div>

                <div className={`project-visual project-visual--${project.icon}`}>
                  <span className="project-orbit project-orbit--one" aria-hidden="true" />
                  <span className="project-orbit project-orbit--two" aria-hidden="true" />
                  <span className="project-icon-shell">
                    <ProjectIcon size={34} strokeWidth={1.35} aria-hidden="true" />
                  </span>
                  <span className="project-visual-coordinate" aria-hidden="true">
                    {project.index} / 03
                  </span>
                </div>

                <div className="project-copy">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
