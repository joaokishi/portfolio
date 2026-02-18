import React from 'react';
import SectionHeading from './SectionHeading';
import { FaUser } from 'react-icons/fa';

const skills = [
  'Python',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'SQL',
  'Matplotlib',
  'Jupyter Notebooks',
  'Git & GitHub',
];

export default function About() {
  return (
    <section className="section" id="about">
      <SectionHeading number="01" text="About Me" />

      <div className="about__content">
        <div className="about__text">
          <p>
            Hello! I'm <span className="about__highlight">João Kishi</span>, a
            curious mind drawn to the world of data science. My journey started
            when I realized how powerful data can be in solving real-world
            problems, from predicting trends to uncovering hidden patterns.
          </p>
          <p>
            I'm currently focused on strengthening my foundations in{' '}
            <strong>machine learning algorithms and deep learning/neural networks</strong>.
            I believe in learning by doing, so most of my knowledge comes from
            online courses and personal projects.
          </p>

          <p className="about__skills-title">Technologies I've been working with:</p>
          <ul className="about__skills">
            {skills.map((s) => (
              <li key={s} className="about__skill-item">{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
