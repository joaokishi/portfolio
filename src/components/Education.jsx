import React from 'react';
import SectionHeading from './SectionHeading';

const items = [
  {
    date: '2025 — Present',
    title: 'Self-Directed Data Science Learning',
    subtitle: 'Online Courses & Personal Projects',
    description:
      'Completing multiple professional certificates in data science. Building a project portfolio through hands-on analysis, ML model development, and data visualization work.',
  },
  {
    date: '2023 — 2025',
    title: 'System Analysis and Development Technician',
    subtitle: 'IFPR - Londrina',
    description:
      'Graduate diploma with a focus on software development and system analysis.',
  },
  {
    date: '2017 — 2021',
    title: 'Technical High School Diploma in Information Technology',
    subtitle: 'IFPR - Londrina',
    description:
      'High school subjects with computer science fundamentals, software engineering and programming basic.',
  },
];

export default function Education() {
  return (
    <section className="section" id="education">
      <SectionHeading number="05" text="Education" />

      <div className="timeline">
        {items.map((item) => (
          <div className="timeline__item" key={item.title}>
            <span className="timeline__dot" />
            <p className="timeline__date">{item.date}</p>
            <h3 className="timeline__title">{item.title}</h3>
            <p className="timeline__subtitle">{item.subtitle}</p>
            <p className="timeline__desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
