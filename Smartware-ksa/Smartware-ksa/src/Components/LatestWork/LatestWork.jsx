import "./LatestWork.css";
import WebsitePreview from "./WebsitePreview";

const projects = [
  {
    id: "PROJECT 01",
    title: "SpreeDigitals",
    description:
      "A vibrant creative-first website showcasing services with clarity, personality, and visual storytelling.",
    url: "https://spreedigitals.com/",
    side: "left",
  },
  {
    id: "PROJECT 02",
    title: "Go Big Or Go Home Magazine",
    description:
      "A bold digital publication designed to inform culture, artists, and emerging stories.",
    url: "https://gobigorgohomemagazine.com/",
    side: "right",
  },
  {
    id: "PROJECT 03",
    title: "James Doyle Photos",
    description:
      "A refined portfolio website created for an architectural photography practice.",
    url: "https://jamesdoylephotos.com/",
    side: "left",
  },
  {
    id: "PROJECT 04",
    title: "Shine Bright Cleaning",
    description:
      "A service-focused website built to communicate trust and professionalism.",
    url: "https://shine-brightcleaning.com/",
    side: "right",
  },
];

const LatestWork = () => {
  return (
    <section className="latest-work">
      <div className="section-header">
        <span>RECENT PROJECTS</span>
        <h2>Our Latest Work</h2>
        <p>
          Explore some of our recent digital solutions built for real businesses.
        </p>
      </div>

      <div className="timeline">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`timeline-item ${project.side}`}
          >
            <div className="timeline-dot"></div>

            <div className="project-content">
              <div className="project-info">
                <span>{project.id}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button>Visit Website</button>
                </a>
              </div>

              <div className="project-preview">
                <WebsitePreview url={project.url} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestWork;