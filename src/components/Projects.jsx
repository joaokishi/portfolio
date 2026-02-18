import React from 'react';
import SectionHeading from './SectionHeading';
import {
  FaFolder,
  FaGithub,
  FaExternalLinkAlt,
} from 'react-icons/fa';

/* ---- Featured project ---- */
const featured = 
  {
    title: 'MNIST Handwritten Digit Classification',
    description: 'A project focused on classifying handwritten digits from the MNIST dataset using various machine learning techniques.',
    tags: ['Python', 'PyTorch', 'CNN', 'OpenCV', 'NumPy', 'Streamlit'],
    github: 'https://github.com/joaokishi/mnist-draw',
    demo: 'https://mnist-draw.streamlit.app/',
  };

/* ---- Other projects ---- */
const projects = [
  {
    title: 'MLOps: Housing Price Predictor',
    description:
      'A production-grade Machine Learning system that not only serves predictions but retrains, tests, and improves itself automatically.',
    tags: ['Python -', 'Scikit-learn -', 'Pandas -','MLflow -', 'Docker -', 'DagsHub'],
    github: 'https://github.com/joaokishi/mlops-housing-project',
    demo: 'https://mlops-housing-project.streamlit.app/',
  },
  {
    title: 'Exploratory Data Analysis — Valorant Champions 2024',
    description: 'Exploratory Data Analysis of the Valorant Champions 2024. Using R and Excel to discover insights about the stats of the players.',
    tags: ['R -', 'RStudio -', 'Excel -', 'Data Visualization'],
    github: 'https://github.com/joaokishi/vct-2024-analysis',
    demo: 'https://joaokishi.github.io/vct-2024-analysis/',
  },

];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <SectionHeading number="03" text="Projects" />

      {/* Featured */}
      <div className="featured-project">
        <p className="featured-project__label">Featured Project</p>
        <h3 className="featured-project__title">{featured.title}</h3>
        <p className="featured-project__desc">{featured.description}</p>
        <div className="featured-project__tags">
          {featured.tags.map((t) => (
            <span className="featured-project__tag" key={t}>{t}</span>
          ))}
        </div>
        <div className="featured-project__links">
          <a href={featured.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href={featured.demo} target="_blank" rel="noreferrer" aria-label="Live demo">
            <FaExternalLinkAlt />
          </a>
        </div>
      </div>

      {/* Grid */}
      <div className="projects__grid">
        {projects.map((p) => (
          <div className="project-card" key={p.title}>
            <div className="project-card__header">
              <span className="project-card__folder"><FaFolder /></span>
              <div className="project-card__links">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <FaGithub />
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" aria-label="Live demo">
                    <FaExternalLinkAlt />
                  </a>
                )}
              </div>
            </div>
            <h3 className="project-card__title">{p.title}</h3>
            <p className="project-card__description">{p.description}</p>
            <div className="project-card__tags">
              {p.tags.map((t) => (
                <span className="project-card__tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
