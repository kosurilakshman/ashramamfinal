import React from 'react';
import './Videosection.css';
import video from "../../../assets/Yagnasala/videos/yagnasala1.mp4"
const VideoSection = () => {
  return (
    <section className="video-section">
      <div className="video-content-wrapper">
        <div className="video-box">
                  <video width="100%" height="auto" controls>
                     <source src={video} type="video/mp4" />
                      Your browser does not support the video tag.
                  </video>
        </div>
        <div className="content-box">
          {/* <h2>Watch Our Vision</h2> */}
          <p>
               <strong>Welcome to the 108 Kunda Gayatri Jnana Mahayagnam – A Divine Gathering of Devotion and Wisdom</strong> 

                  The Yagnashala is built with great care, love, and respect for our traditions. First, special Peepal wood sticks called Samidha are prepared to keep the holy fire burning during the Yagna. Then, 108 fire pits (Kundas) are made for people to offer prayers together. The entrance of the Yagnashala is beautifully decorated to welcome everyone. It is a place where people come together to pray, find peace, and feel the joy of being part of something sacred.</p>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
