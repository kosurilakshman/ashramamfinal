import React from 'react';
import './Donate.css';
import heading2 from '../../../assets/Yagnasala/Heading2.webp';

const DonateSection = () => {
  return (
    <section className="donate-section">
                  <div className="header-about">
                       <img src={heading2} alt="service-heading" className="About-header" />
                  </div>
      <p>
             "Let’s work together to keep our spiritual traditions alive.Your donation will help build a special place for culture, faith, and peace."
      </p>

      {/* <Link to="/donations" className="donate-button">
        Donate Now
      </Link> */}

    </section>
  );
};

export default DonateSection;
