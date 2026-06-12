import { useEffect, useState } from "react";
import "./Footer.css";



const Footer = () => {

const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.body.classList.contains("dark"));
    };

    checkTheme();

    const observer = new MutationObserver(checkTheme);

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);


  return (
    <footer className="footer">

      {/* Circle Layer */}
      <div className="footer-circle">
        <img
          src="/Circle.webp"
          alt="Smartware"
          className="footer-bg-image"
        />
      </div>

      {/* Content Layer */}
      <div className="footer-content">

        <div className="footer-col footer-about">
            <img
  src={isDark ? "/logo-white.webp" : "/logo-dark.webp"}
  alt="Smartware"
  className="footer-logo"
/>

            <p className="footer-description">
                Smartware Technologies delivers innovative software solutions,
                AI-powered automation, digital transformation services, and
                data-driven strategies that help businesses scale efficiently
                and achieve sustainable growth in the digital era.
            </p>
        </div>

        <div className="footer-col">
          <h4>Services</h4>

        <ul>
            <li>Custom Software Development</li>
            <li>Web & Mobile Applications</li>
            <li>AI & Business Automation</li>
            <li>Cloud & Infrastructure</li>
            <li>Digital Marketing Solutions</li>
            <li>Data Analytics & Intelligence</li>
        </ul>
        </div>

        <div className="footer-col">
          <h4>Pages</h4>

          <ul>
            <li>About Us</li>
            <li>Portfolio</li>
            <li>Case Studies</li>
            <li>Blogs & Insights</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>

          <ul>
            <li>info@smartwareksa.com</li>
            <li>+966 54 775 7265</li>
            <li>Makkah, Saudi Arabia</li>
            <li>Sun – Thu | 9:00 AM – 6:00 PM</li>
          </ul>
        </div>

      </div>

      <div className="footer-divider"></div>

      <div className="footer-bottom vision-logo-wrapper">
        <img
            src="/vision-dark.webp"
            alt="Vision 2030"
            className="vision-logo vision-logo-dark"
        />

        <img
            src="/vision-white.webp"
            alt="Vision 2030"
            className="vision-logo vision-logo-white"
        />

        <p>
          © 2025 Smartware Technologies. All rights reserved.
        </p>
      </div>
        <p >
          © 2025 Smartware Technologies. All rights reserved.
        </p>
    </footer>
  );
};

export default Footer;