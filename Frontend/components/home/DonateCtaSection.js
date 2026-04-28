'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

const amounts = ['₹250 — 1 Tree', '₹1,000 — 4 Trees', '₹2,500 — 10 Trees', '₹10,000 — 40 Trees'];
const trust   = ['🔒 SSL Secured', '💯 100% to Planting', '📋 80G Deductible', '✨ Instant Certificate'];

export default function DonateCtaSection() {
  return (
    <section className="section-pad">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          style={{
            position: 'relative', overflow: 'hidden',
            borderRadius: 24, textAlign: 'center',
            padding: 'clamp(2.5rem, 7vw, 5rem) clamp(1.25rem, 5vw, 3rem)',
          }}
        >
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&auto=format&q=60')`,
            backgroundSize: 'cover', backgroundPosition: 'center',
          }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(5,15,8,0.97) 0%, rgba(22,101,52,0.9) 50%, rgba(5,15,8,0.97) 100%)' }} />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <motion.div
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', marginBottom: '1.25rem' }}
            >🌳</motion.div>

            <h2 style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 'clamp(2rem, 6vw, 3.75rem)',
              fontWeight: 900, lineHeight: 1.1,
              color: '#fff', margin: '0 0 1rem',
            }}>
              Plant a Tree,<br />
              <span className="gradient-text">Change a Life.</span>
            </h2>

            <p style={{
              fontSize: 'clamp(0.95rem, 2.5vw, 1.15rem)', lineHeight: 1.7,
              color: 'rgba(255,255,255,0.6)', maxWidth: '48ch',
              margin: '0 auto clamp(1.75rem, 5vw, 2.5rem)',
            }}>
              ₹250 plants one tree absorbing 10kg of CO₂ per year. Every rupee goes directly to planting.
            </p>

            {/* Amount chips */}
            <div style={{
              display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
              gap: '0.625rem', marginBottom: 'clamp(1.75rem, 5vw, 2.5rem)',
            }}>
              {amounts.map((a) => (
                <Link key={a} href="/donate" style={{ textDecoration: 'none' }}>
                  <button
                    style={{
                      padding: '0.6rem 1.25rem', borderRadius: 12, cursor: 'pointer',
                      background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)',
                      color: '#fff', fontSize: 'clamp(0.8rem, 2vw, 0.9rem)', fontWeight: 500,
                      transition: 'all 0.2s',
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.borderColor = 'rgba(245,158,11,0.5)'; e.currentTarget.style.background = 'rgba(245,158,11,0.1)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; }}
                  >{a}</button>
                </Link>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginBottom: 'clamp(1.5rem, 4vw, 2rem)' }}>
              <Link href="/donate">
                <button className="btn-primary" style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.05rem)', padding: '0.875rem 2.25rem' }}>
                  🌱 Donate Now
                </button>
              </Link>
              <Link href="/about">
                <button className="btn-ghost" style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.05rem)', padding: '0.875rem 2rem' }}>
                  Learn More
                </button>
              </Link>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem 1.25rem' }}>
              {trust.map((b) => (
                <span key={b} style={{ fontSize: 'clamp(0.7rem, 2vw, 0.8rem)', color: 'rgba(255,255,255,0.35)' }}>{b}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
