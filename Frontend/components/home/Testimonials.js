'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectionTitle from '@/components/ui/SectionTitle';

const data = [
  {
    name: 'Riya Sharma', role: 'Donor — Bangalore', emoji: '👩‍💼', trees: 2, rating: 5,
    quote: "I donated ₹500 for 2 trees last year. Today, I get monthly photos of them growing in Rajasthan. The most meaningful thing I've done online.",
  },
  {
    name: 'Arjun Mehta', role: 'Corporate Donor — Mumbai', emoji: '👨‍💼', trees: 500, rating: 5,
    quote: 'Our company planted 500 trees for CSR. The tracking dashboard made impact reporting to stakeholders effortless. Excellent platform.',
  },
  {
    name: 'Priya Nair', role: 'Volunteer — Kerala', emoji: '👩‍🌾', trees: 120, rating: 5,
    quote: 'The volunteer app makes updating tree status and uploading photos seamless. I feel proud knowing donors see my work in real-time.',
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const t = data[idx];

  return (
    <section className="section-pad" style={{ background: 'rgba(22,101,52,0.05)', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '60%', height: 200, background: 'radial-gradient(ellipse, rgba(34,197,94,0.04), transparent 70%)', pointerEvents: 'none' }} />
      <div className="container" style={{ maxWidth: 720 }}>
        <SectionTitle label="Testimonials" title="Stories from Our" highlight="Community" center />

        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            style={{
              textAlign: 'center',
              background: 'rgba(10,31,16,0.7)',
              border: '1px solid rgba(34,197,94,0.1)',
              borderRadius: 20,
              padding: 'clamp(1.5rem, 5vw, 3rem)',
              marginBottom: '1.75rem',
              backdropFilter: 'blur(16px)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', gap: 3, marginBottom: '1.25rem' }}>
              {Array.from({ length: t.rating }).map((_, i) => (
                <span key={i} style={{ color: '#f59e0b', fontSize: 'clamp(1rem,3vw,1.25rem)' }}>★</span>
              ))}
            </div>
            <p style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 'clamp(1.05rem, 3vw, 1.35rem)',
              lineHeight: 1.7,
              color: 'rgba(240,253,244,0.88)',
              fontStyle: 'italic',
              margin: '0 0 1.75rem',
            }}>
              "{t.quote}"
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
              <span style={{ fontSize: 'clamp(2rem, 6vw, 2.5rem)' }}>{t.emoji}</span>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#fff', margin: 0, fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>{t.name}</p>
                <p style={{ fontSize: 'clamp(0.75rem, 2vw, 0.85rem)', color: 'rgba(255,255,255,0.45)', margin: '2px 0' }}>{t.role}</p>
                <p style={{ fontSize: '0.75rem', color: '#4ade80', fontWeight: 600, margin: 0 }}>🌳 {t.trees} tree{t.trees !== 1 ? 's' : ''}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          {['←', '→'].map((arrow, di) => (
            <button
              key={arrow}
              onClick={() => setIdx((i) => (i + (di === 0 ? -1 : 1) + data.length) % data.length)}
              style={{
                width: 38, height: 38, borderRadius: '50%',
                border: '1px solid rgba(34,197,94,0.2)',
                background: 'transparent', color: 'rgba(255,255,255,0.55)',
                fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(34,197,94,0.1)'; e.currentTarget.style.color = '#fff'; }}
              onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}
            >{arrow}</button>
          )).slice(0, 1)}
          <div style={{ display: 'flex', gap: 6 }}>
            {data.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                style={{
                  height: 7, borderRadius: 9999, border: 'none', cursor: 'pointer',
                  transition: 'width 0.3s, background 0.3s',
                  width: i === idx ? 24 : 7,
                  background: i === idx ? '#4ade80' : 'rgba(34,197,94,0.25)',
                }}
              />
            ))}
          </div>
          {['←', '→'].map((arrow, di) => (
            <button
              key={arrow + di}
              onClick={() => setIdx((i) => (i + (di === 0 ? -1 : 1) + data.length) % data.length)}
              style={{
                width: 38, height: 38, borderRadius: '50%',
                border: '1px solid rgba(34,197,94,0.2)',
                background: 'transparent', color: 'rgba(255,255,255,0.55)',
                fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(34,197,94,0.1)'; e.currentTarget.style.color = '#fff'; }}
              onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}
            >{arrow}</button>
          )).slice(1)}
        </div>
      </div>
    </section>
  );
}
