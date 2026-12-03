import { useEffect, useState } from 'react';
import { FaMoon, FaSun , FaFileDownload} from 'react-icons/fa';
import '../App.css';
import ThemeToggle from './ThemeToggle';
import { Link } from 'react-router';

// const navItems = [
//   { href: '#about', label: 'About' },
//   { href: '#experience', label: 'Experience' },
//   { href: '#projects', label: 'Projects' },
//   { href: '#skills', label: 'Skills' },
//   { href: '#contact', label: 'Contact' },
// ];

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  {
    id: 'pub',
    label: 'Publications',
    route: '/projects/plant-viability-cv-system'
  },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
export default function Navbar({ theme, toggleTheme }) {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.42;

      let current = 'hero';

      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;

        if (section.offsetTop <= scrollPosition) {
          current = id;
        }
      });

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });

    window.history.replaceState(null, '', window.location.pathname);
  };

  return (
    <nav className="navbar" aria-label="Primary navigation">
      {/* <a href="#hero" className="nav-logo" aria-label="Go to hero section">
        <span className="nav-mark">OS</span>
        {/* <span className="nav-name">Omisha</span> * /}
      </a> */}
      <button
        type="button"
        className="nav-logo nav-button-reset"
        aria-label="Go to hero section"
        onClick={() => scrollToSection('hero')}
      >
        <span className="nav-mark">OS</span>
      </button>

      <div className="nav-right">
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              {item.route ? (
                <Link
                  to={item.route}
                  className="nav-link"
                  state={{
                    backTo: '/',
                    backLabel: 'Back to Portfolio',
                    backState: { scrollTo: 'projects' }
                  }}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  type="button"
                  className={`nav-link nav-button ${
                    activeId === item.id ? 'active' : ''
                  }`}
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                </button>
              )}
            </li>
          ))}
        </ul>
         <a
            className="nav-resume"
            // href="https://drive.google.com/file/d/1OLzuxHuMGDQI-GSjZzFP5DHu0Gz2DHAG/view?usp=sharing"
            href="https://drive.google.com/file/d/1kFI5Glr9WvWHRXv8aVGev_D5cE6oSxLi/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            aria-label="Resume"
            title="View Resume"
          >
            Resume
          </a>

          
        {/* <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button> */}
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </nav>
  );
}
