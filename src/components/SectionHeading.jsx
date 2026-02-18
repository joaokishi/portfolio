import React from 'react';

export default function SectionHeading({ number, text }) {
  return (
    <div className="section-heading">
      <span className="section-heading__number">{number}.</span>
      <h2 className="section-heading__text">{text}</h2>
      <span className="section-heading__line" />
    </div>
  );
}
