'use client';

import { motion } from 'motion/react';

export default function PageHero({ label, title, highlight, subtitle, children }) {
  return (
    <section style={{
      position: 'relative',
      paddingTop: 'calc(72px + clamp(3rem, 8vw, 5rem))',
      paddingBottom: 'clamp(3rem, 6vw, 4.5rem)',
      textAlign: 'center',
      overflow: 'hidden',
      background: 'linear-gradient(180deg, rgba(22,101,52,0.07) 0%, transparent 100%)',
    }}>
      {/* Subtle grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.025,
        backgroundImage: 'linear-gradient(rgba(74,222,128,1) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,1) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />
      {/* Top glow */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 'clamp(300px,60vw,600px)', height: 'clamp(150px,30vw,280px)',
        background: 'radial-gradient(ellipse, rgba(34,197,94,0.09) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {label && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: '1.25rem' }}>
              <span style={{ height: 1, width: 28, background: 'rgba(245,158,11,0.7)' }} />
              <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#f59e0b' }}>
                {label}
              </span>
              <span style={{ height: 1, width: 28, background: 'rgba(245,158,11,0.7)' }} />
            </div>
          )}

          <h1 style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 'clamp(2.2rem, 7vw, 4.5rem)',
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
            color: '#fff',
            margin: '0 0 1.25rem',
          }}>
            {title}{' '}
            {highlight && <span className="gradient-text">{highlight}</span>}
          </h1>

          {subtitle && (
            <p style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
              lineHeight: 1.7,
              color: 'rgba(240,253,244,0.6)',
              maxWidth: '56ch',
              margin: '0 auto',
            }}>
              {subtitle}
            </p>
          )}

          {children && <div style={{ marginTop: '2rem' }}>{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
