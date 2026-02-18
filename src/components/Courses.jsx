import React from 'react';
import SectionHeading from './SectionHeading';
import { FaCertificate, FaGraduationCap, FaBookOpen } from 'react-icons/fa';

const courses = [
  {
    icon: <FaCertificate />,
    title: 'Machine Learning Specialization',
    provider: 'Stanford Online, DeepLearning.AI',
    description:
      'Supervised and unsupervised learning; recommender systems and reinforcement learning; and neural networks and deep learning.',
    date: 'In Progress',
  },
  {
    icon: <FaGraduationCap />,
    title: 'Data Analytics Professional Certificate',
    provider: 'Google',
    description:
      'Hands-on introduction to the essential data analytics tools and processes, such as SQL, Tableau, and R.',
    date: 'Completed — Mar 2025',
  },
  {
  icon: <FaGraduationCap />,
    title: 'Advanced Data Analytics Professional Certificate',
    provider: 'Google',
    description:
      'Advanced statistical methods, machine learning, and complex Python programming to solve more intricate business problems.',
    date: 'Completed — Oct 2025',
  },
];

export default function Courses() {
  return (
    <section className="section" id="courses">
      <SectionHeading number="04" text="Courses & Certifications" />

      <div className="courses__grid">
        {courses.map((c) => (
          <div className="course-card" key={c.title}>
            <div className="course-card__icon">{c.icon}</div>
            <div className="course-card__info">
              <h3 className="course-card__title">{c.title}</h3>
              <p className="course-card__provider">{c.provider}</p>
              <p className="course-card__desc">{c.description}</p>
              <p className="course-card__date">{c.date}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
