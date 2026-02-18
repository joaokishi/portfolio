import React from 'react';
import { FaGithub, FaLinkedin, FaKaggle } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export default function Sidebars() {
  return (
    <>
      {/* Left — social icons */}
      <div className="social-sidebar">
        <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
        <a href="https://kaggle.com" target="_blank" rel="noreferrer" aria-label="Kaggle">
          <FaKaggle />
        </a>
      </div>

      {/* Right — email */}
      <div className="email-sidebar">
        <a href="mailto:joaopedroakira36@gmail.com">joaopedroakira36@gmail.com</a>
      </div>
    </>
  );
}
