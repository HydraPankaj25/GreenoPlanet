'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import SectionTitle from '@/components/ui/SectionTitle';

const steps = [
  { num: '01', icon: '💳', title: 'You Donate',       desc: 'Choose a campaign and donate from ₹250. 100% secure, eligible for 80G tax deduction.', color: '#f59e0b' },
  { num: '02', icon: '🎯', title: 'Tree Assigned',    desc: 'A tree with a unique GPS coordinate is assigned to your account instantly.', color: '#4ade80' },
  { num: '03', icon: '🌱', title: 'Volunteer Plants', desc: 'A verified volunteer plants your tree at the exact location within 7 days.', color: '#34d399' },
  { num: '04', icon: '📱', title: 'You Track It',     desc: 'Monthly photos and GPS updates keep you connected to your tree\'s growth.', color: '#86efac' },
];

export default function HowItWorks() {
  return (
    <section className="section-pad" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(22,101,52,0.12), transparent 60%)', pointerEvents: 'none' }} />
      <div className="container" style={{ position: 'relative' }}>
        <SectionTitle
          label="How It Works"
          title="From Donation to"
          highlight="Living Tree"
          subtitle="Transparent, end-to-end. Your generosity becomes real green change."
          center
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(1, 1fr)',
          gap: 'clamp(0.75rem, 2vw, 1.25rem)',
        }}>
          <style>{`
            @media(min-width: 640px) { .hiw-grid { grid-template-columns: repeat(2,1fr) !important; } }
            @media(min-width: 900px) { .hiw-grid { grid-template-columns: repeat(4,1fr) !important; } }
          `}</style>
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              style={{
                padding: 'clamp(1.25rem, 3vw, 1.75rem)',
                borderRadius: 18,
                background: `rgba(${s.color === '#f59e0b' ? '245,158,11' : s.color === '#4ade80' ? '74,222,128' : s.color === '#34d399' ? '52,211,153' : '134,239,172'},0.05)`,
                border: `1px solid rgba(${s.color === '#f59e0b' ? '245,158,11' : s.color === '#4ade80' ? '74,222,128' : s.color === '#34d399' ? '52,211,153' : '134,239,172'},0.18)`,
                transition: 'transform 0.25s',
              }}
              whileHover={{ y: -5 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, fontSize: '1.4rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: `${s.color}18`, border: `1px solid ${s.color}35`,
                }}>{s.icon}</div>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2rem, 6vw, 3.5rem)', fontWeight: 900, color: s.color, opacity: 0.18, lineHeight: 1 }}>{s.num}</span>
              </div>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1rem, 2.5vw, 1.15rem)', fontWeight: 700, color: '#fff', margin: '0 0 0.5rem' }}>{s.title}</h3>
              <p style={{ fontSize: 'clamp(0.82rem, 2vw, 0.9rem)', lineHeight: 1.6, color: 'rgba(255,255,255,0.52)', margin: 0 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
          <Link href="/campaigns">
            <button className="btn-green">🌱 Start Your Tree Journey</button>
          </Link>
        </div>
      </div>
    </section>
  );
}
