import HeadingSketch from '../components/HeadingSketch';
import { useState } from 'react';
import SkillTag from '../components/SkillTag';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';
import '../styles/projects.css';

const skills = [...new Set(projects.flatMap(project => project.skills))].sort();

export default function Projects() {
  const [selected, setSelected] = useState([]);
  const toggle = skill => setSelected(current => current.includes(skill)
    ? current.filter(item => item !== skill)
    : [...current, skill]);
  const visible = projects.filter(project =>
    !selected.length || project.skills.some(skill => selected.includes(skill)));

  return (
    <div className="container">
      <h1>Projects<HeadingSketch name="projects" /></h1>
      <details className="filters">
        <summary>Filter by technology {selected.length > 0 && `(${selected.length})`}</summary>
        <div className="skills-container">
          {skills.map(skill => (
            <SkillTag key={skill} name={skill} onClick={() => toggle(skill)}
              isHighlighted={selected.includes(skill)} />
          ))}
        </div>
      </details>
      {selected.length > 0 && <button className="reset" onClick={() => setSelected([])}>Clear filters</button>}
      <div className="projects-list">
        {visible.map(project => (
          <ProjectCard key={project.title} project={project} onSkillClick={toggle} highlightedSkill={selected} />
        ))}
      </div>
    </div>
  );
}
