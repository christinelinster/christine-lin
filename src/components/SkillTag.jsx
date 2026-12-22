import '../styles/skill-tag.css';

export default function SkillTag({ name, onClick, isHighlighted, readonly }) {
  if (readonly) return <span className="skill-tag">{name}</span>;
  return <button className="skill-tag" aria-pressed={isHighlighted} onClick={onClick}>{name}</button>;
}
