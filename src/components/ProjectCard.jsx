import { ArrowUpRight } from 'lucide-react';
import SkillTag from './SkillTag';
import '../styles/project-card.css';

function Artwork({ project }) {
  return (
    <a className={`artwork ${project.artwork}`} href={project.live || project.github}
      target="_blank" rel="noreferrer" aria-label={`${project.title} - ${project.action || 'View source'}`}>
      <img src={project.logo} alt="" />
    </a>
  );
}

export default function ProjectCard({ project, onSkillClick, highlightedSkill = [] }) {
  return (
    <article className="project" id={project.artwork}>
      {project.artwork && <Artwork project={project} />}
      <div className="project-copy">
        {project.artwork && <span className="category">{project.overline}</span>}
        <div className="project-caption">
          <h3>{project.title}</h3>
          <div className="project-links">
            {project.live && <a href={project.live} target="_blank" rel="noreferrer">
              {project.action || 'View demo'} <ArrowUpRight />
            </a>}
            {project.github && <a href={project.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight />
            </a>}
          </div>
        </div>
        <p>{project.description}</p>
        <div className="project-technologies">
          {project.skills.map(skill => (
            <SkillTag key={skill} name={skill} readonly={!onSkillClick}
              onClick={() => onSkillClick(skill)} isHighlighted={highlightedSkill.includes(skill)} />
          ))}
        </div>
      </div>
    </article>
  );
}
