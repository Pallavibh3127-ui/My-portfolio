import React from 'react';
import { motion } from 'framer-motion';

const educationData = [
  {
    institution: "Maharani Cluster University",
    years: "2023 - 2026",
    degree: "BSc Data Science"
  },
  {
    institution: "Prajwal Composite PU College",
    years: "2020 - 2022",
    degree: "Class XII - 91.7%"
  }
];

export default function Education() {
  return (
    <section id="education" className="section-padding" style={{ paddingTop: '2rem' }}>
      <div className="section-header left-align">
        <h2>Education</h2>
      </div>
      
      <div style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '2px solid var(--border-color)' }}>
        {educationData.map((edu, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            style={{ position: 'relative', marginBottom: '3rem' }}
          >
            <div style={{
              position: 'absolute', width: '14px', height: '14px', background: 'var(--bg-color)',
              border: '3px solid var(--accent-1)', borderRadius: '50%', left: '-30px', top: '5px'
            }}></div>
            <h4 style={{ fontSize: '1.25rem', margin: '0 0 0.25rem 0' }}>{edu.institution}</h4>
            <span style={{ display: 'inline-block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-1)', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
              {edu.years}
            </span>
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>{edu.degree}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
