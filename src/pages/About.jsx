import LinkArrow from '../components/LinkArrow';
import HeadingSketch from '../components/HeadingSketch';
import { Link } from "react-router-dom";
import { Camera, ExternalLink, Film, Image } from 'lucide-react';
import SkillTag from '../components/SkillTag';
import { allSkills } from '../data/skills';
import aboutContent from "../data/about";
import "../styles/about.css";

export default function About() {
  return (
    <div className="container about-container">
      <div className="about-content">

        <div className="about-bio-section">
          <h1>About me<HeadingSketch name="about" /></h1>
          <div className="portrait">
            <img src="/christine.webp" alt="Christine Lin on the slopes in her snowboarding gear" />
            <div className="gallery-placeholders" aria-hidden="true">
              {[Camera, Image, Film].map((Icon, index) => (
                <span key={index}><Icon strokeWidth={1.5} /></span>
              ))}
            </div>
          </div>

          <div className="about-text">
            <p>
              {aboutContent.introduction} I co-created <Link to="/#kairos">Kairos</Link> and served as
              lead software engineer on the team that built it. We gave AI agents a way to share
              knowledge and track how facts change over time.
            </p>
            <p>{aboutContent.origin}</p>
            <p>{aboutContent.perspective}</p>
            <p>{aboutContent.interests}</p>
            <Link to="/experience" className="cta-button">Experience &amp; education <LinkArrow /></Link>
          </div>
        </div>

        <section id="skills" className="about-details">
          <h2>Technical skills<HeadingSketch name="skills" /></h2>
          <dl>
            {allSkills.map(({ category, items }) => (
              <div key={category}>
                <dt>{category}</dt>
                <dd>
                  {items.map(item => <SkillTag key={item} name={item} readonly />)}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="certifications-section">
          <h2>
            Certifications<HeadingSketch name="certifications" />
          </h2>
          <div className="certifications-list">

            <a href="/cspo.pdf" target="_blank" rel="noopener noreferrer" className="cert-item is-link">
              <div className="cert-content">
                <span className="cert-title">Certified Scrum Product Owner</span>
                <span className="cert-meta">Scrum Alliance • 2024</span>
              </div>
              <ExternalLink className="cert-arrow" size={20} strokeWidth={1.5} />
            </a>

            <a href="/agile-pm.pdf" target="_blank" rel="noopener noreferrer" className="cert-item is-link">
              <div className="cert-content">
                <span className="cert-title">Agile Project Management</span>
                <span className="cert-meta">Google • 2023</span>
              </div>
              <ExternalLink className="cert-arrow" size={20} strokeWidth={1.5} />
            </a>

          </div>
        </section>
      </div>
    </div>
  );
}
