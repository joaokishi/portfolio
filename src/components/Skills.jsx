import React from 'react';
import SectionHeading from './SectionHeading';
import {
  FaPython,
  FaChartBar,
  FaDatabase,
  FaTools,
  FaServer,
  FaCode,
} from 'react-icons/fa';

const categories = [
  {
    icon: <FaPython />,
    title: 'Programming & Libraries',
    items: ['Python', 'R', 'Pandas', 'NumPy', 'Scikit-learn'],
  },
  {
    icon: <FaChartBar />,
    title: 'Visualization & Reporting',
    items: ['Matplotlib', 'Seaborn', 'Plotly', 'Tableau'],
  },
  {
    icon: <FaDatabase />,
    title: 'Data & Databases',
    items: ['SQL', 'Excel', 'CSV / JSON wrangling', 'Web Scraping'],
  },
  {
    icon: <FaTools />,
    title: 'Tools & Workflow',
    items: ['Jupyter', 'Git & GitHub', 'VS Code', 'Google Colab'],
  },
  {
    icon: <FaServer />,
    title: 'MLOps',
    items: ['MLflow', 'Docker', 'DagsHub'],
  },
  {
    icon: <FaCode />,
    title: 'Coding',
    items: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <SectionHeading number="02" text="Skills & Tools" />

      <div className="skills__grid">
        {categories.map((cat) => (
          <div className="skill-card" key={cat.title}>
            <div className="skill-card__icon">{cat.icon}</div>
            <h3 className="skill-card__title">{cat.title}</h3>
            <div className="skill-card__list">
              {cat.items.map((item) => (
                <span className="skill-tag" key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
