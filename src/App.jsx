import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Courses from './components/Courses';
import Education from './components/Education';
import Contact from './components/Contact';
import Sidebars from './components/Sidebars';

export default function App() {
  /* Intersection Observer — fade-in on scroll */
  useEffect(() => {
    const elements = document.querySelectorAll('.section, .contact');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in', 'visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => {
      el.classList.add('fade-in');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <Sidebars />

      <main>
        <div className="section-wrapper section-wrapper--alt">
          <Hero />
        </div>

        <div className="section-wrapper">
          <About />
        </div>

        <div className="section-wrapper section-wrapper--alt">
          <Skills />
        </div>

        <div className="section-wrapper">
          <Projects />
        </div>

        <div className="section-wrapper section-wrapper--alt">
          <Courses />
        </div>

        <div className="section-wrapper">
          <Education />
        </div>

        <div className="section-wrapper section-wrapper--alt">
          <Contact />
        </div>
      </main>
    </>
  );
}
