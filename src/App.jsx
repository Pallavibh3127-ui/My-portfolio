import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Portfolio from './components/Portfolio';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import CodingProfiles from './components/CodingProfiles';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import BackgroundElements from './components/BackgroundElements';
import GameAudio from './components/GameAudio';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <BackgroundElements />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Portfolio />
        <About />
        <Education />
        <CodingProfiles />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <GameAudio url="https://drive.google.com/uc?export=download&id=1Jc7nMp07eK1-innzzZe-hC5uhTwdISqr" />
    </div>
  );
}

export default App;
