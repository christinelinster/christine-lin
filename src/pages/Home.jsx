import HeadingSketch from '../components/HeadingSketch';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';
import experiences from '../data/experiences';
import ProfileBadge from '../components/ProfileBadge';
import Workstation from '../components/Workstation';
import '../styles/home.css';

const featured = projects.filter(project => project.artwork);

export default function Home() {
  return (
    <div className="wrap">
      <header className="intro">
        <p className="greeting">Hi, I’m Christine Lin</p>
        <h1>Software Engineer<span aria-hidden="true">.</span></h1>
        <Workstation projects={featured} />
        <ProfileBadge />
        <div className="specialty">
          <p>I’m the lead software engineer and co-creator of <a href="#kairos">Kairos</a>, a shared memory layer for AI agents.</p>
          <Link to="/about#skills" aria-label={`View technical skills including ${featured[0].skills.join(', ')}`}>
            {featured[0].skills.map(skill => <span key={skill}>{skill}</span>)}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </header>
      <section id="work">
        <div className="section-head">
          <h2>Selected projects<HeadingSketch name="projects" /></h2>
          <Link to="/projects">All projects <ArrowUpRight /></Link>
        </div>
        <div className="featured">
          {featured.map(project => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>
      <section id="experience">
        <div className="section-head">
          <h2>Experience<HeadingSketch name="experience" /></h2>
          <Link to="/experience">Full history <ArrowUpRight /></Link>
        </div>
        {experiences.map(role => (
          <Link className="job" key={role.id} to={`/experience#${role.id}`}>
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
