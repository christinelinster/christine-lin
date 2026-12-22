import { ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import '../styles/navbar.css';

export default function Navbar() {
  const { pathname, key } = useLocation();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const nav = useRef(null);
  const toggle = useRef(null);
  const { isDarkMode, toggleDarkMode } = useTheme();

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 28);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => { setOpen(false); }, [key, compact]);

  useEffect(() => {
    if (!open) return;
    const dismiss = event => {
      if (!nav.current.contains(event.target)) setOpen(false);
    };
    const mobile = window.matchMedia('(max-width: 820px)');
    const close = () => setOpen(false);
    mobile.addEventListener('change', close);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      mobile.removeEventListener('change', close);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  function handleKey(event) {
    if (open && event.key === 'Escape') {
      setOpen(false);
      toggle.current.focus();
    }
  }

  const actions = (
    <div className="nav-actions">
      <button onClick={toggleDarkMode} aria-label="Dark mode" aria-pressed={isDarkMode}>
        {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={16} /></a>
    </div>
  );

  return (
    <nav ref={nav} className={`navbar${compact ? ' compact' : ''}`} onKeyDown={handleKey}>
      <div className="wrap nav-inner">
        <Link to="/" className="home-link" aria-label="Christine Lin home" onClick={() => setOpen(false)}>
          <img src="/christine-lin.svg" alt="" />
        </Link>
        <button ref={toggle} className="menu" aria-controls="navigation" aria-expanded={open}
          aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
          {compact && 'Menu'}
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`} id="navigation">
          {compact && <Link to="/" onClick={() => setOpen(false)}>Home</Link>}
          {pathname === '/' && <>
            <a href="#work" onClick={() => setOpen(false)}>Projects</a>
            <a href="#experience" onClick={() => setOpen(false)}>Experience</a>
          </>}
          {(pathname === '/' ? ['About', 'Contact'] : ['Projects', 'Experience', 'About', 'Contact']).map(label => (
            <NavLink key={label} to={'/' + label.toLowerCase()} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
          {compact && actions}
        </div>
        {!compact && actions}
      </div>
    </nav>
  );
}
