import React from 'react';
import yagnasala_hero_img from '../../../assets/gallery5.webp'; // update image path
import './Herosection.css';

const YagnasalaHero = () => {
  return (
    <main className="yagnasala-hero-wrapper">
      <div className="yagnasala-hero-img-container">
        <img src={yagnasala_hero_img} alt="Yagnasala Construction" className="yagnasala-hero-img" />
      </div>
    </main>
  );
};

export default YagnasalaHero;