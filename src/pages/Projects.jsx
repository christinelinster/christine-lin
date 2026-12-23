import HeadingSketch from '../components/HeadingSketch';
import { useState } from 'react';
import SkillTag from '../components/SkillTag';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';
import '../styles/projects.css';

const primary = ['Python', 'TypeScript', 'React', 'FastAPI', 'PostgreSQL', 'AI / ML', 'Infrastructure'];
const more = [...new Set(projects.flatMap(project => project.skills))]
  .filter(skill => !primary.includes(skill)).sort();

export default function Projects() {
  const [selected, setSelected] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const toggle = skill => setSelected(current => current.includes(skill)
    ? current.filter(item => item !== skill)
    : [...current, skill]);
  const visible = projects.filter(project =>
    !selected.length || selected.some(skill =>
      project.skills.includes(skill) || project.focus?.includes(skill)));

  const filterButton = skill => (
    <SkillTag key={skill} name={skill} onClick={() => toggle(skill)}
      isHighlighted={selected.includes(skill)} />
  );

  return (
    <div className="container">
      <h1>Projects<HeadingSketch name="projects" /></h1>
      <div className="filters" role="group" aria-label="Filter projects by technology or focus">
        <div className="skills-container">
          <SkillTag name="All" isHighlighted={!selected.length} onClick={() => setSelected([])} />
          {primary.map(filterButton)}
          {!expanded && more.filter(skill => selected.includes(skill)).map(filterButton)}
          <button className="more-filters" aria-expanded={expanded} aria-controls="other-filters"
            onClick={() => setExpanded(!expanded)}>
            {expanded ? '− Less' : '+ More'}
          </button>
        </div>
        <div className="skills-container" id="other-filters" hidden={!expanded}>
          {expanded && more.map(filterButton)}
        </div>
      </div>
      <div className="projects-list" aria-live="polite">
        {visible.map(project => (
          <ProjectCard key={project.title} project={project} onSkillClick={toggle} highlightedSkill={selected} />
        ))}
      </div>
    </div>
  );
}
