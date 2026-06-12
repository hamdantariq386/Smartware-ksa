import { useEffect, useState } from "react";
import "./Showcase.css";

const images = [
  { src: "/gallery/9.png", className: "small" },
  { src: "/gallery/12.png", className: "small" },
  { src: "/gallery/3.png", className: "large-wide" },
  { src: "/gallery/4.png", className: "small" },
  { src: "/gallery/5.png", className: "small" },
  { src: "/gallery/6.png", className: "tall" },
  { src: "/gallery/7.png", className: "small" },
  { src: "/gallery/8.png", className: "small" },
  { src: "/gallery/1.png", className: "small" },
  { src: "/gallery/10.png", className: "small" },
  { src: "/gallery/11.png", className: "wide" },
  { src: "/gallery/2.png", className: "small" },
];

const Showcase = () => {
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
    <section className={`showcase ${isDark ? "dark-showcase" : ""}`}>
      <div className="showcase-header">
        <span>GALLERY</span>

        <h2>Visual Showcase</h2>

        <p>
          A modern masonry gallery with images and videos from our creative work.
        </p>
      </div>

      <div className="masonry-grid">
        {images.map((item, index) => (
          <div
            key={index}
            className={`gallery-item ${item.className}`}
          >
            <img src={item.src} alt="" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Showcase;
