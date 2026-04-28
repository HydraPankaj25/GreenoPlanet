'use client';

import { motion } from 'motion/react';
import SectionTitle from '@/components/ui/SectionTitle';

const metrics = [
  { icon: '🌡️', val: '1.2°C', label: 'Temperature drop in planted zones' },
  { icon: '💧', val: '40%',   label: 'Increase in groundwater retention' },
  { icon: '🦜', val: '60+',   label: 'Bird species returned' },
  { icon: '👨‍👩‍👧', val: '2.4K', label: 'Rural families benefited' },
];

export default function ImpactSection() {
  return (
    <section className="section-pad" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: 500, height: 500, background: 'radial-gradient(circle, rgba(34,197,94,0.04), transparent 60%)', pointerEvents: 'none' }} />
      <div className="container">
        <style>{`@media(min-width:768px){ .impact-grid { grid-template-columns: 1fr 1fr !important; align-items: center !important; } }`}</style>
        <div className="impact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'clamp(2.5rem, 6vw, 5rem)' }}>

          {/* Image col */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ position: 'relative' }}
          >
            <div style={{ borderRadius: 24, overflow: 'hidden', aspectRatio: '1/1', maxWidth: 480 }}>
              <img
                src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&auto=format&q=70"
                alt="Impact"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{
                position: 'absolute', top: -16, right: 0,
                padding: '0.875rem 1.25rem', borderRadius: 16,
                background: 'rgba(10,31,16,0.95)', border: '1px solid rgba(34,197,94,0.2)',
                backdropFilter: 'blur(16px)',
              }}
            >
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.2rem, 3vw, 1.6rem)', fontWeight: 900, color: '#4ade80', margin: 0, lineHeight: 1 }}>52K+</p>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', margin: '2px 0' }}>Trees Planted</p>
              <p style={{ fontSize: '0.72rem', color: '#22c55e', fontWeight: 700, margin: 0 }}>↑ +18% this month</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              style={{
                position: 'absolute', bottom: -16, left: 0,
                padding: '0.875rem 1.25rem', borderRadius: 16,
                background: 'rgba(10,31,16,0.95)', border: '1px solid rgba(34,197,94,0.15)',
                backdropFilter: 'blur(16px)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <span style={{ fontSize: '1.25rem' }}>🙌</span>
                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>340+ volunteers active</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#4ade80', fontWeight: 600, margin: 0 }}>This week</p>
            </motion.div>
          </motion.div>

          {/* Content col */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionTitle label="Real Impact" title="Every Tree Makes a" highlight="Difference"
              subtitle="Our plantation drives are scientifically monitored and verified." />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '0.75rem', marginBottom: '1.75rem' }}>
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  style={{
                    padding: 'clamp(0.875rem, 2vw, 1.25rem)',
                    borderRadius: 14,
                    background: 'rgba(22,101,52,0.12)',
                    border: '1px solid rgba(34,197,94,0.12)',
                    display: 'flex', alignItems: 'flex-start', gap: 10,
                  }}
                >
                  <span style={{ fontSize: 'clamp(1.25rem, 3vw, 1.5rem)', flexShrink: 0 }}>{m.icon}</span>
                  <div>
                    <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.1rem, 3vw, 1.35rem)', fontWeight: 900, color: '#4ade80', margin: '0 0 2px', lineHeight: 1 }}>{m.val}</p>
                    <p style={{ fontSize: 'clamp(0.72rem, 2vw, 0.8rem)', lineHeight: 1.4, color: 'rgba(255,255,255,0.5)', margin: 0 }}>{m.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div style={{ paddingTop: '1.25rem', borderTop: '1px solid rgba(34,197,94,0.1)' }}>
              <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.3)', marginBottom: 10 }}>Recognised By</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['MoEFCC', 'UN Environment', 'WWF India', 'NABARD'].map((p) => (
                  <span key={p} style={{ padding: '0.3rem 0.875rem', borderRadius: 9999, fontSize: '0.78rem', border: '1px solid rgba(34,197,94,0.18)', color: 'rgba(255,255,255,0.4)' }}>{p}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
