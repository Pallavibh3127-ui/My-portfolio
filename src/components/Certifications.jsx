import React from 'react';
import { motion } from 'framer-motion';
import { Award, BarChart, Database } from 'lucide-react';

const certs = [
  {
    title: "Data Science & Machine Learning",
    platform: "FSP",
    link: "https://fsp-assessment-certificates.s3.ap-southeast-1.amazonaws.com/%27/s3/buckets/fsp-assessment-certificates%27/Pallavi%2BBH_157810430.pdf.pdf",
    icon: <Database size={24} />
  },
  {
    title: "Power BI",
    platform: "Simplilearn",
    link: "https://simpli-web.app.link/e/9Nl7nzIQ01b",
    icon: <BarChart size={24} />
  },
  {
    title: "Data Analytics",
    platform: "Simplilearn",
    link: "https://simpli-web.app.link/e/0bAtEVEQ01b",
    icon: <Award size={24} />
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding">
      <div className="section-header">
        <h2>Certifications</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
        {certs.map((cert, i) => (
          <motion.a
            key={i}
            href={cert.link}
            target="_blank"
            rel="noreferrer"
            className="glass"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 10, borderColor: 'var(--accent-1)' }}
            style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', borderRadius: '20px' }}
          >
            <div style={{ width: '52px', height: '52px', background: 'var(--pill-bg)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-1)', flexShrink: 0 }}>
              {cert.icon}
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{cert.title}</h4>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{cert.platform}</span>
            </div>
            <span style={{ fontSize: '0.9rem', color: 'var(--accent-1)', fontWeight: 500 }}>
              View Credential &rarr;
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
