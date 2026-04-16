import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="section-header left-align">
        <h2>About Me</h2>
        <p>My background and what drives me</p>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
           <div style={{ position: 'relative' }}>
             <div style={{ 
               position: 'absolute', top: '10px', left: '10px', width: '100%', height: '100%', 
               border: '2px solid var(--accent-1)', borderRadius: '24px', zIndex: 0 
             }}></div>
             <img 
               src="/images/profile-pic.jpg" 
               alt="Pallavi BH" 
               style={{ 
                 width: '100%', maxWidth: '320px', borderRadius: '24px', position: 'relative', zIndex: 1, 
                 boxShadow: 'var(--shadow-md)', display: 'block', objectFit: 'cover', aspectRatio: '4/5'
               }} 
               onError={(e) => { e.target.style.display = 'none'; }}
             />
           </div>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <motion.div 
            className="glass"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ padding: '2.5rem', borderRadius: '24px' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Career Objective</h3>
            <p style={{ lineHeight: 1.7, fontSize: '1.05rem', color: 'var(--text-muted)' }}>
              Passionate about transforming raw data into meaningful business solutions. I am eager to combine my analytical skills and technical knowledge to contribute to organizational growth while continuously learning and improving.
            </p>
          </motion.div>

          <motion.div 
            className="glass"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            style={{ padding: '2.5rem', borderRadius: '24px' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>My Focus Areas</h3>
            <ul style={{ listStyle: 'none' }}>
              {[
                'Data Analytics & Visualization',
                'Database Management & Query Optimization',
                'Machine Learning & Predictive Modeling',
                'Backend App Development (Flask, Python)'
              ].map((item, i) => (
                <li key={i} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
                  <span style={{ color: 'var(--accent-1)', fontSize: '1.2rem' }}>&rarr;</span> {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
