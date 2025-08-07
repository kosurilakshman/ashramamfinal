import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import image_1 from "../../assets/Dhero-img-1.webp";
import image1 from "../../assets/gosala/goshala-hero-img1.webp";
import image2 from "../../assets/gosala/goshala-hero-img2.webp";
import image3 from "../../assets/gosala/goshala-hero-img3.webp";
import goshala_img1 from '../../assets/gosala/goshala-img1.webp'
import goshala_img2 from '../../assets/gosala/goshala-img2.webp'
import goshala_img3 from '../../assets/gosala/goshala-img3.webp'
import header_img from "../../assets/gosala/image.webp";
import hero_vd from "../../assets/gosala/goshala-video.mp4";
import '../Gosala/gosala.css'
 
 
 
const Goshala = () => {
  return (
    <>
      <section>
        <div className="goshala-hero-container">
          <Carousel showThumbs={false} infiniteLoop autoPlay>
            <div className="goshala-hero-img-box">
              <img
                src={image3}
                alt="Sligoshala-e 1"
                className="goshala-hero-img"
              />
            </div>
            <div className="goshala-hero-img-box">
              <img
                src={image2}
                alt="Sligoshala-e 2"
                className="goshala-hero-img"
              />
            </div>
            <div className="goshala-hero-img-box">
              <img
                src={image1}
                alt="Sligoshala-e 3"
                className="goshala-hero-img"
              />
            </div>
          </Carousel>
        </div>
        <div className="goshala-second-container">
          <div className="goshala-video-container">
            <video controls autoPlay muted loop className="goshala-video" >
              <source src={hero_vd} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="goshala-second-para">
            <img
              src={header_img}
              alt="goshala-heading"
              className="goshala-header"
            />
            <p className="gosala-para">
              Our holy Goshala is being built right now. It will be a safe and
              loving place for our cows because they are very important to our
              culture and beliefs. We are using old, traditional ways to build
              it. With help from many people, we are making a home that cares
              for the cows and nature. Please keep watching to see how we are
              doing as we work to finish this special place
            </p>
          </div>
        </div>
        <div className="goshala-third-container">
          <div class="goshala-banner">
  <p class="goshala-subtext">
    Protecting Native Breed Cows Is The Need Of The Hour As It's Quickly Becoming Extinct!
  </p>
  <h1 class="goshala-main-heading">
    Goshala We On A Mission To Protect Indian Native Cows.
    Cow Protection Is Part Of Our Dharma And Social Responsibility!
  </h1>
</div>
 
           <div className="goshala-article-boxes">
          <div className="goshala-article">
            <img src={goshala_img1} alt="box-1" className="goshala-img" />
            <h2 className="goshala-box-heading">1. What We Do? </h2>
            <p className="goshala-box-para">
              We have a loving home for every cow at our ashramam. We provide them
              with a secure place to reside, clean food to consume, and lots of
              care. Our Goshala is a serene abode where the cows feel secure,
              joyful, and relaxed
            </p>
          </div>
          <div className="goshala-article">
            <img src={goshala_img2} alt="box-1" className="goshala-img" />
            <h2 className="goshala-box-heading">2. Why Save Cows? </h2>
            <p className="goshala-box-para">
              Cows are holy and part of our faith. They help farmers by giving
              milk and natural manure. Saving cows means saving our traditions
              and the earth
            </p>
          </div>
          <div className="goshala-article">
            <img src={goshala_img3} alt="box-1" className="goshala-img" />
            <h2 className="goshala-box-heading">3. Why Native Breed Cows? </h2>
            <p className="goshala-box-para">
              Our native cows are strong and healthy. They live well in our land
              and give pure milk. They also help keep the soil good and healthy
            </p>
          </div>
        </div>
 
        </div>
       
      </section>
    </>
  );
};
 
export default Goshala;