import HeadingSketch from '../components/HeadingSketch';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import { coreSkills } from '../data/skills';
import projects from '../data/projects';
import experiences from '../data/experiences';
import ProfileBadge from '../components/ProfileBadge';
import Workstation from '../components/Workstation';
import '../styles/home.css';

const kairos = projects.find(project => project.artwork === 'kairos');
const otherProjects = projects.filter(project => project.artwork && project !== kairos);

export default function Home() {
  return (
    <div className="wrap">
      <header className="intro">
        <p className="greeting">Hi, I’m Christine Lin</p>
        <h1>Software Engineer<span aria-hidden="true">.</span></h1>
        <Workstation kairos={kairos} />
        <ProfileBadge />
      </header>
      <section id="work">
        <div className="section-head">
          <h2>Selected projects<HeadingSketch name="projects" /></h2>
          <Link to="/projects">All projects <ArrowRight /></Link>
        </div>
        <article id="kairos" className="kairos-feature">
          <a className="artwork kairos" href={kairos.live} aria-label="Read the Kairos case study">
            <img src={kairos.logo} alt="" />
          </a>
          <div>
            <span className="category">Featured project · {kairos.overline}</span>
            <h3>{kairos.title}</h3>
            <p>Kairos is an open-source memory service that lets AI agents share knowledge across sessions.</p>
            <p>
              As lead software engineer and co-creator, I built the core APIs, designed recovery
              workflows across PostgreSQL and Neo4j, and implemented graph-level access controls.
            </p>
            <a className="cta-button" href={kairos.live}>Read the case study <ArrowUpRight size={18} /></a>
          </div>
        </article>
        <div className="featured">
          {otherProjects.map(project => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>
      <section id="skills">
        <div className="section-head">
          <h2>Technical skills<HeadingSketch name="skills" /></h2>
          <Link to="/about#skills">All skills <ArrowRight /></Link>
        </div>
        <div className="skills-grid">
          {coreSkills.map(({ category, items }) => (
            <div key={category}>
              <h3>{category}</h3>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section id="experience">
        <div className="section-head">
          <h2>Experience<HeadingSketch name="experience" /></h2>
          <Link to="/experience">Full history <ArrowRight /></Link>
        </div>
        {experiences.map(role => (
          <Link className="job" id={`role-${role.id}`} key={role.id} to={`/experience#${role.id}`}>
            <div>
              <strong>{role.title}</strong>
              <span>{role.company}</span>
            </div>
            <p>{role.overview}</p>
            <span>{role.period} <ArrowUpRight size={17} /></span>
          </Link>
        ))}
      </section>
    </div>
  );
}
