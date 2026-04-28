'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';

const badges = ['🔒 Secure', '📍 GPS Tracked', '📸 Monthly Photos', '🏆 80G Benefits'];

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY   = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const fadeY = useTransform(scrollYProgress, [0, 0.7], [0, 40]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      style={{ position: 'relative', minHeight: '100svh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}
    >
      {/* BG */}
      <motion.div style={{ y: bgY, position: 'absolute', inset: 0, zIndex: 0 }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&auto=format&fit=crop&q=70')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          transform: 'scale(1.08)',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg,rgba(5,15,8,0.82) 0%,rgba(5,15,8,0.55) 45%,rgba(5,15,8,0.85) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 50%,rgba(34,197,94,0.07) 0%,transparent 60%)' }} />
      </motion.div>

      {/* Floating bits */}
      {[
        { e: '🌿', top: '22%', left: '6%',  d: 0 },
        { e: '🌱', top: '35%', right: '8%', d: 1.5 },
        { e: '🍃', bottom: '30%', left: '5%', d: 0.8 },
      ].map((f, i) => (
        <motion.div
          key={i} style={{ position: 'absolute', fontSize: 22, pointerEvents: 'none', ...f, zIndex: 5 }}
          animate={{ y: [0, -12, 0], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 5+i, delay: f.d, repeat: Infinity, ease: 'easeInOut' }}
        >{f.e}</motion.div>
      ))}

      {/* Content */}
      <motion.div
        style={{ y: fadeY, opacity, position: 'relative', zIndex: 10, width: '100%' }}
      >
        <div className="container" style={{ paddingTop: 'calc(72px + clamp(2.5rem, 8vw, 5rem))', paddingBottom: 'clamp(2.5rem, 6vw, 4rem)' }}>
          <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '0.4rem 1rem', borderRadius: 9999, marginBottom: 'clamp(1.5rem, 4vw, 2rem)',
                background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.22)',
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', flexShrink: 0 }} className="pulse-dot" />
              <span style={{ color: '#86efac', fontSize: 'clamp(0.75rem, 2vw, 0.875rem)', fontWeight: 500 }}>
                52,480+ trees planted across India 🌍
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: '#fff',
                margin: '0 0 1.25rem',
              }}
            >
              Plant a Tree,<br />
              <span className="gradient-text">Change a Life.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.65 }}
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                lineHeight: 1.7,
                color: 'rgba(255,255,255,0.65)',
                margin: '0 0 clamp(1.75rem, 4vw, 2.5rem)',
                maxWidth: '52ch', marginInline: 'auto',
              }}
            >
              Donate from ₹250 and get a GPS-tracked tree with monthly photo updates. Join 1,200+ donors building a greener India.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58 }}
              style={{
                display: 'flex', flexWrap: 'wrap', gap: '0.75rem',
                justifyContent: 'center', marginBottom: 'clamp(1.5rem, 4vw, 2.5rem)',
              }}
            >
              <Link href="/donate">
                <button className="btn-primary">
                  🌳 Donate a Tree
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.15rem 0.5rem', borderRadius: 9999, background: 'rgba(0,0,0,0.2)' }}>
                    From ₹250
                  </span>
                </button>
              </Link>
              <Link href="/about">
                <button className="btn-ghost">▶ Our Story</button>
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem 1.5rem' }}
            >
              {badges.map((b) => (
                <span key={b} style={{ fontSize: 'clamp(0.7rem, 2vw, 0.8rem)', color: 'rgba(255,255,255,0.4)' }}>{b}</span>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{
            width: 24, height: 36, border: '1.5px solid rgba(255,255,255,0.2)',
            borderRadius: 12, display: 'flex', justifyContent: 'center', paddingTop: 6,
          }}
        >
          <div style={{ width: 3, height: 8, borderRadius: 9999, background: '#4ade80', opacity: 0.8 }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
