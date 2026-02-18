import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <p className="hero__greeting">Hi, my name is</p>
      <h1 className="hero__name">João Kishi</h1>
      <h2 className="hero__tagline">I explore data to find insights.</h2>
      <p className="hero__description">
        Data Scientist focused on end-to-end ML workflows, from statistical modeling and feature 
        engineering to deployment. Currently leveraging Python, SQL, and Scikit-Learn to extract 
        narratives from noise and build scalable data products.
      </p>
      <a href="#projects" className="hero__cta">
        View My Work <FaArrowRight />
      </a>
    </section>
  );
}
