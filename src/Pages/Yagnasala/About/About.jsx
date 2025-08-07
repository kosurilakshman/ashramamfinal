import React from 'react';
import image1 from '../../../assets/Yagnasala/image.webp';
import image2 from '../../../assets/Yagnasala/image2.webp';
import image3 from '../../../assets/Yagnasala/image4.webp';
import heading1 from '../../../assets/Yagnasala/Heading1.webp';
import './About.css';

const About = () => {
  const cards = [
    {
      id: 1,
      image: image1,
      title: 'Yagna Samidha Preparation',
      description:'Peepal wood sticks prepared for the Yagna.They help keep the sacred fire burning during the ritual.',
    },
    {
      id: 2,
      image: image2,
      title: 'Preparations for the 108-Kunda Yagna',
      description:
        'We are making 108 fire pits for a big Yagnam.Many people will come to pray for peace.',
    },
    {
      id: 3,
      image: image3,
      title: 'Divine Light Circle: Uniting Hearts in Devotion',
      description:
        'Hundreds gather in a spiritual gathering, lighting diyas in a beautifully crafted rangoli to invoke blessings and spread positivity.',
    },
  ];

  return (
    <section className="about-section">
             <div className="header-about">
                  <img src={heading1} alt="service-heading" className="About-header" />
             </div>
  
      <div className="cards-container">
        {cards.map(({ id, image, title, description }) => (
          <div key={id} className="card">
            <img src={image} alt={title} />
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
