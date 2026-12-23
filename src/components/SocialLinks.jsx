import LinkArrow from './LinkArrow';
import { Github, Linkedin } from 'lucide-react';
import '../styles/social-links.css';

export default function SocialLinks() {
  return (
    <footer className="wrap socials">
      <a href="mailto:lin.christine19@gmail.com">lin.christine19@gmail.com</a>
      <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume <LinkArrow /></a>
      <a href="https://github.com/christinelinster" aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={20} /></a>
      <a href="https://linkedin.com/in/christinelin19" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
    </footer>
  );
}
