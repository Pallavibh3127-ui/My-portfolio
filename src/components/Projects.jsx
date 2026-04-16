import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "Smart Todo Application",
    badge: "Python Full-Stack",
    description: "A comprehensive task management system featuring sales and product task categorization with AI-based priority prediction. Optimizes database queries for high efficiency.",
    tech: ["Python", "Flask", "SQLite", "SQLAlchemy"],
    github: "https://github.com/Pallavibh3127-ui",
    demo: null
  },
  {
    title: "Sales Data Visualization",
    badge: "Data Analysis",
    description: "Analyzed large datasets using Pandas and NumPy to identify market trends. Exported key insights to interactive dashboard interfaces for business decisions.",
    tech: ["Pandas", "NumPy", "Excel", "Python"],
    github: null,
    demo: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="section-header">
        <h2>Featured Projects</h2>
        <p>Recent work and technical challenges</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className="glass"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, boxShadow: 'var(--shadow-md)' }}
            transition={{ duration: 0.3 }}
            style={{ padding: '2.5rem', borderRadius: '24px', display: 'flex', flexDirection: 'column' }}
          >
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-1)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
              {project.badge}
            </span>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{project.title}</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, flex: 1 }}>{project.description}</p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '1.5rem 0' }}>
              {project.tech.map(t => (
                <span key={t} style={{ fontSize: '0.8rem', background: 'var(--bg-color)', border: '1px solid var(--border-color)', padding: '0.2rem 0.6rem', borderRadius: '8px', color: 'var(--text-muted)' }}>
                  {t}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-main)' }}>
                  <Github size={18} /> Code
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-main)' }}>
                  <ExternalLink size={18} /> Demo
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
