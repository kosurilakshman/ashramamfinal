import header_img from '../../../assets/sub-heading.png';
import service_img from '../../../assets/service-img.png';
import '../Services/Services.css';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet'; // Make sure this is installed: `npm install react-helmet`
import hero_video from '../../../assets/hero-video.mp4';
import hero_img from "../../../assets/heroimg.png";
import service_img1 from '../../../assets/service-img1.webp';
import service_img2 from '../../../assets/service-img2.webp';
import service_img3 from '../../../assets/service-img3.webp';
import service_img4 from '../../../assets/service-img4.webp';
import service_img5 from '../../../assets/service-img5.webp';
import service_img6 from '../../../assets/service-img6.webp';

const Services = () => {

  const services = [
    {
      img: service_img1,
      title: "Seva",
      para: "Volunteer your time and abilities in service of ashramam and its cause.",
      url: "/sevas"
    },
    {
      img: service_img2,
      title: "E-Hundi",
      para: "Gain access to online sources, updates, and information about devotional practice.",
      url: "/donations#donation-grid"
    },
    {
      img: service_img3,
      title: "Yagnashala",
      para: "Participate in homas and rituals performed periodically for peace and prosperity.",
      url: "/Yagnashala"
    },
    {
      img: service_img4,
      title: "Goshala",
      para: "Caring for our cows is an important contribution to our ashramam's service to dharma.",
      url: '/goshala'
    },
    {
      img: service_img5,
      title: "Accommodation",
      para: "Stay within the peaceful premises on spiritual retreats or pilgrimages.",
    },
    {
      img: service_img6,
      title: "Volunteer",
      para: "Get involved with our community in everyday ashramam's activities and events.",
      url: '/Volunteer'
    },
  ];

  return (
    <>
      {/* Helmet for VideoObject schema markup */}
      <Helmet>
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "name": "Gayatri Ashramam Services Overview",
            "description": "A visual overview of services offered by Sri Ramakrishna Shanti Ashramam including Seva, Goshala, Yagnashala, and more.",
            "thumbnailUrl": "https://www.gayatriashramam-amaravati.org/assets/video-thumbnail.webp",
            "uploadDate": "2025-07-11",
            "contentUrl": "https://www.gayatriashramam-amaravati.org/assets/hero-video.mp4",
            "embedUrl": "https://www.gayatriashramam-amaravati.org",
            "publisher": {
              "@type": "Organization",
              "name": "Gayatri Tirdam – Sri Ramakrishna Shanti Ashramam",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.gayatriashramam-amaravati.org/images/logo.webp"
              }
            }
          }
        `}
        </script>
      </Helmet>

      <section className="service-container">
        <div className="video-container">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="background-video"
          >
            <source src={hero_video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <img src={hero_img} alt="Hero" className="center-image" />
        </div>

        <div className="service-header">
          <img src={header_img} alt="service-heading" className="header-img" />
        </div>

        <div className="service-bg-wrapper">
          <div className="service-grid" id="volunteer-service">
            {services.map((service, index) => (
              <Link to={service.url || "#"} key={index} className="service-box">
                <img src={service.img} alt="services-img" loading="lazy" className='services-img' />
                <h3 className="service-title">{service.title}</h3>
                <p className="service-para">{service.para}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="service-box2">
          <div className="service-img-container">
            <img src={service_img} alt="service-box-img" className='service-box-img' />
          </div>
          <div className="service-box-content">
            <p className='service-text'>
              The Sri Rukmini Satyabhama Gopika Sahitha Sri Krishna Mandiram. Motivated by timeless heritage and the call for spiritual balance, this temple of the future will be a beacon of faith and a haven for hearts from all over the world.
            </p>
            <Link to="/temples">
              <button className='service-btn'>Know more</button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
