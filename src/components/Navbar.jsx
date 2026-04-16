import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function Navbar({ theme, toggleTheme }) {
  const [active, setActive] = useState('');
  
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let current = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 150) {
          current = section.getAttribute('id');
        }
      });
      setActive(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="glass" style={{
      position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1000,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 2.5rem',
      borderTop: 'none', borderLeft: 'none', borderRight: 'none', borderRadius: 0
    }}>
      <a href="#" style={{ fontWeight: 700, fontSize: '1.25rem' }}>Pallavi<span style={{ color: 'var(--accent-1)' }}>.</span></a>
      <nav style={{ display: 'flex', gap: '2rem' }} className="nav-links">
        {['about', 'education', 'profiles', 'skills', 'projects'].map(link => (
          <a
            key={link}
            href={`#${link}`}
            style={{ 
              textTransform: 'capitalize', 
              fontSize: '0.9rem', 
              fontWeight: 500,
              color: active === link ? 'var(--text-main)' : 'var(--text-muted)',
              transition: 'color 0.2s',
              borderBottom: active === link ? '2px solid var(--accent-1)' : '2px solid transparent',
              paddingBottom: '0.2rem'
            }}
          >
            {link}
          </a>
        ))}
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={toggleTheme} style={{ 
          background: 'var(--pill-bg)', border: '1px solid var(--border-color)', color: 'var(--text-main)', cursor: 'pointer', padding: '0.6rem', borderRadius: '50%', display: 'flex'
        }}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
