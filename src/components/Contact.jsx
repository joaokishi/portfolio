import React from 'react';
import { FaEnvelope } from 'react-icons/fa';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <p className="section-heading__number" style={{ marginBottom: '0.5rem' }}>
        06. What's Next?
      </p>
      <h2 className="contact__heading">Get In Touch</h2>
      <p className="contact__text">
        I'm always open to discussing data science projects, collaboration
        opportunities, or just chatting about interesting models. Whether you
        have a question or just want to say hi, hit me up!
      </p>
      <a href="mailto:joaopedroakira36@gmail.com" className="contact__btn">
        <FaEnvelope /> Say Hello
      </a>
    </section>
  );
}
