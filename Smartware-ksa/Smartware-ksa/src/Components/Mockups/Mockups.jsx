import "./Mockups.css";

const mockups = [
  {
    title: "Dark Cup Cafe",
    image: "/mockups/mockup1.png",
    tag1: "Coffee Shop",
    tag2: "Mockup",
  },
  {
    title: "Sunrise",
    image: "/mockups/mockup2.png",
    tag1: "Hotel",
    tag2: "Mockup",
  },
  {
    title: "Nexura",
    image: "/mockups/mockup3.png",
    tag1: "Ecommerce",
    tag2: "Mockup",
  },
  {
    title: "Elvator",
    image: "/mockups/mockup4.png",
    tag1: "Construction",
    tag2: "Mockup",
  },
  {
    title: "Finpulse",
    image: "/mockups/mockup5.png",
    tag1: "Fintech",
    tag2: "Mockup",
  },
  {
    title: "MediCare",
    image: "/mockups/mockup6.png",
    tag1: "Healthcare",
    tag2: "Mockup",
  },
];

const Mockups = () => {
  return (
    <section className="mockups-section">
      <div className="mockups-header">
        <span>MOCKUPS</span>
        <h2>Our Designs and Mockups</h2>
        <p>
          Explore industry-inspired website concepts blending strategy,
          creativity, and user experience for growth.
        </p>
      </div>

      <div className="mockups-grid">
        {mockups.map((item, index) => (
          <div className="mockup-card" key={index}>
            <div className="mockup-image">
              <img src={item.image} alt={item.title} />
               <button className="image-arrow">
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      d="M7 17L17 7M17 7H8M17 7V16"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</button>
            </div>

            <div className="mockup-footer">
              <h3>{item.title}</h3>
              

              <div className="mockup-tags">
                <span>{item.tag1}</span>
                <span>{item.tag2}</span>
              </div>
              
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Mockups;