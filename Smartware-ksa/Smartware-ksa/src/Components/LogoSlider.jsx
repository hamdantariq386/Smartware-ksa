import "./LogoSlider.css";

const LogoSlider = () => {
  const logos = [1, 2, 3, 4, 5, 6, 7];

  return (
    <div className="logo-slider-wrapper">
      <div className="fade-left"></div>
      <div className="fade-right"></div>

      <div className="logo-slider">
        <div className="slide-track">
          {[...logos, ...logos].map((logo, index) => (
            <img
              key={index}
              src={`/logos/${logo}.png`}
              alt={`Logo ${logo}`}
              className="logo-item"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoSlider;