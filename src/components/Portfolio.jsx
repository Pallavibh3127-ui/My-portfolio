import React from 'react';
import { motion } from 'framer-motion';
import './Portfolio.css';

// SVG URLs for common Data Science and Web Dev tools
// Using jsdelivr CDN for Devicon ensures absolute URLs that work perfectly in Vite without local path configuration.
const skillsData = [
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" },
  { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" }
];

export default function Portfolio() {
  // Framer Motion variants for staggered fade-in
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15 // 0.15s delay between each card's animation
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const handleScrollDown = () => {
    // Scroll to the skills section smoothly when clicked
    const skillsSection = document.getElementById('portfolio-skills');
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 1. Welcome Page Section */}
      <section className="portfolio-welcome">
        <h1>Welcome to my Portfolio</h1>
        <button className="scroll-btn" onClick={handleScrollDown}>
          Scroll Down
        </button>
      </section>

      {/* 2. Skills Section */}
      <section id="portfolio-skills" className="portfolio-skills">
        <h2 className="skills-title">Technical Skills</h2>
        
        {/* Animated Grid Container */}
        <motion.div 
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          // Trigger animation once when the section comes into view
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skillsData.map((skill, index) => (
            <motion.div 
              key={index} 
              className="skill-card"
              variants={cardVariants}
            >
              {/* Image mapping handles external CDN assets smoothly */}
              <img src={skill.icon} alt={`${skill.name} icon`} className="skill-icon" />
              <span className="skill-label">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
}
