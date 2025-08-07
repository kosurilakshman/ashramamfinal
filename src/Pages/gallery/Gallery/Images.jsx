import React from 'react';
import image1 from '../../../assets/gallery2-header.webp';
import gallery1 from '../../../assets/Moment1.webp';
import gallery2 from '../../../assets/Moment2.webp';
import gallery3 from '../../../assets/Moment3.webp';
import gallery4 from '../../../assets/Moment4.webp';

import './Gallery.css';

const FooterGallery = () => (
<section className="footer-gallery">
  <div className="header-img-wrapper">
    <img src={image1} alt="service-heading" className="header-img" loading="lazy" />
  </div>

  <div className="gallery-images-container">

  { <a href="https://drive.google.com/drive/folders/1Ji8LqLF6DCDN6pG7mji_ZvAAhBVn9Crg">
  <img src={gallery1} alt="Open 2025 Gallery Folder" className="year-gallery-img"  />
  </a> }

   
   { <a href="https://drive.google.com/drive/folders/1NEZhbnkYTCBquK2_9Z7aV9MvqZtrldJi" target="_blank" rel="noopener noreferrer">
          <img src={gallery2} alt="Open 2025 Gallery Folder" className="year-gallery-img" />
   </a> }

    {<a href="https://drive.google.com/drive/folders/1DXn4CetDC8bA6KeVJLPRb3jRAVrPujl8" target="_blank" rel="noopener noreferrer">
          <img src={gallery3} alt="Open 2025 Gallery Folder" className="year-gallery-img"  />
   </a> }

    {<a href="https://drive.google.com/drive/folders/1kkRcAWJagTXORputRy6JEHZDi9yRDm3G" target="_blank" rel="noopener noreferrer">
          <img src={gallery4} alt="Open 2025 Gallery Folder"className="year-gallery-img"  />
   </a>}

 </div>
</section>


);

export default FooterGallery;
