import HeadingSketch from '../components/HeadingSketch';
import ExperienceRole from "../components/ExperienceRole";
import experiences from "../data/experiences";
import degrees from "../data/degrees";
import "../styles/experience.css";

const Experience = () => {
  return (
    <div className="container experience-container">
      <div className="experience-content">

        {/* SECTION 1: WORK EXPERIENCE */}
        <div className="section">
          <div className="experience-header">
            <h1 className="experience-title">Experience<HeadingSketch name="experience" /></h1>
          </div>
          <dl className="experience-list">
            {experiences.map((experience) => (
              <ExperienceRole
                key={experience.title}
                {...experience}
              />
            ))}
          </dl>
        </div>

        {/* SECTION 2: EDUCATION */}
        <div className="section">
          <div className="experience-header">
            <h2 className="section-title">Education & technical <span className="sketch-tail">training<HeadingSketch name="education" /></span></h2>
          </div>
          <dl className="experience-list">
            {degrees.map((deg) => (
              <ExperienceRole
                key={deg.title}
                {...deg}
              />
            ))}
          </dl>
        </div>

      </div>
    </div>
  );
}

export default Experience;