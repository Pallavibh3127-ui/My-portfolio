import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{
          background: 'var(--accent-gradient)', padding: '5rem 3rem', borderRadius: '32px', color: '#fff', textAlign: 'center', boxShadow: 'var(--shadow-md)'
        }}
      >
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Let's Connect</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', marginBottom: '3rem' }}>
          I'm currently looking for new opportunities
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '3rem', marginBottom: '3rem' }}>
          <a href="mailto:pallavibh3127@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.1rem', fontWeight: 500, color: '#fff' }}>
            <Mail /> pallavibh3127@gmail.com
          </a>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.1rem', fontWeight: 500, color: '#fff' }}>
            <Phone /> +91 7026689952
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
          <a href="https://github.com/Pallavibh3127-ui" target="_blank" rel="noreferrer" style={{ 
            width: '56px', height: '56px', background: 'rgba(255,255,255,0.15)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', backdropFilter: 'blur(8px)', transition: 'transform 0.2s'
          }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-4px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            <Github />
          </a>
          <a href="https://www.linkedin.com/in/pallavi-bh" target="_blank" rel="noreferrer" style={{ 
            width: '56px', height: '56px', background: 'rgba(255,255,255,0.15)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', backdropFilter: 'blur(8px)', transition: 'transform 0.2s'
          }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-4px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            <Linkedin />
          </a>
        </div>
      </motion.div>
      <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        © 2026 Pallavi BH. Crafted with passion.
      </div>
    </section>
  );
}
