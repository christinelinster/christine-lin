import LinkArrow from './LinkArrow';
import SkillTag from './SkillTag';
import '../styles/experience-role.css';

export default function ExperienceRole({ id, title, company, period, overview, website, description = [], skills = [], links = [] }) {
  return (
    <div className="experience-role" id={id}>
      <dt className="role-title">
        {title}
        <span className="role-company">
          {website ? <a href={website}>{company} <LinkArrow /></a> : company}
          {period && <span>{period}</span>}
        </span>
      </dt>

      {overview && <dd className="role-overview">{overview}</dd>}
      {description.length > 0 && (
        <dd className="role-description">
          <ul>
            {description.map((point, index) =>
              <li key={`${company}-${index}`}>{point}</li>
            )}
          </ul>
        </dd>
      )}

      {links.length > 0 && (
        <dd className="role-links">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="artifact-link"
            >
              {link.label}
              <LinkArrow />
            </a>
          ))}
        </dd>
      )}
      <dd className="role-skills">
        {skills.map((skill) => (
          <SkillTag
            key={skill}
            name={skill}
            readonly={true}
          />
        ))}
      </dd>
    </div>
  );
}
