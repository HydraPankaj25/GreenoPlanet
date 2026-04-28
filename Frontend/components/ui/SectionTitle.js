'use client';

import { motion } from 'motion/react';

export default function SectionTitle({ label, title, highlight, subtitle, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ marginBottom: 'clamp(2rem, 5vw, 3.5rem)', textAlign: center ? 'center' : 'left' }}
    >
      {label && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10, marginBottom: '0.875rem',
          justifyContent: center ? 'center' : 'flex-start',
        }}>
          <span style={{ height: 1, width: 24, background: 'rgba(245,158,11,0.7)', flexShrink: 0 }} />
          <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#f59e0b', whiteSpace: 'nowrap' }}>
            {label}
          </span>
          <span style={{ height: 1, width: 24, background: 'rgba(245,158,11,0.7)', flexShrink: 0 }} />
        </div>
      )}
      <h2 style={{
        fontFamily: "'Outfit', sans-serif",
        fontSize: 'clamp(1.9rem, 5vw, 3.2rem)',
        fontWeight: 900,
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
        color: '#fff',
        margin: '0 0 0.875rem',
      }}>
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p style={{
          fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
          lineHeight: 1.7,
          color: 'rgba(240,253,244,0.55)',
          maxWidth: '55ch',
          margin: center ? '0 auto' : 0,
        }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
