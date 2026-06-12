import { useEffect, useState } from "react";
import LogoSlider from "./LogoSlider";
import "./Hero.css";

const Hero = () => {
  const texts = [
    "Free Consultation",
    "Grow Your Business",
    "Automate Business",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="grid-bg"></div>

      <div className="hero-content">
        
        <div className="hero-top">
            <div className="trusted-badge">
                <div className="trusted-logos">
                    <img src="/trusted-logos.png/1.png" alt="" />
                    <img src="/trusted-logos.png/2.png" alt="" />
                    <img src="/trusted-logos.png/3.png" alt="" />
                </div>
                <span>Trusted by over +400 people in the business.</span>
            </div>

            <div className="climate-badge">
                <img src="/stripeclimate.png" alt="Stripe Climate" />
                <span>Stripe Climate member</span>
            </div>
        </div>

        <h1 key={index} className="hero-title animate">
         {texts[index]}
        </h1> 

        <p className="hero-subtitle">
          Empowering Businesses with Smart Digital & IT Solutions
        </p>

        <div className="hero-buttons">
          <button>About Us</button>
          <button>Contact Us →</button>
        </div>
        <div className="hero-slider-wrapper">
            <LogoSlider />
        </div>
      </div>
</section>
  );
};

export default Hero;