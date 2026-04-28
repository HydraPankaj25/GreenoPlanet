'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

const stats = [
  { value: 52480, suffix: '+', label: 'Trees Planted',  icon: '🌳', color: '#4ade80' },
  { value: 1240,  suffix: '+', label: 'Happy Donors',   icon: '💚', color: '#34d399' },
  { value: 340,   suffix: '+', label: 'Volunteers',     icon: '🙌', color: '#f59e0b' },
  { value: 14,    suffix: '',  label: 'States Covered', icon: '📍', color: '#86efac' },
];

function Counter({ to, suffix, run }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    let cur = 0;
    const inc = to / 55;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= to) { setVal(to); clearInterval(t); }
      else setVal(Math.floor(cur));
    }, 22);
    return () => clearInterval(t);
  }, [run, to]);
  return <>{val.toLocaleString('en-IN')}{suffix}</>;
}

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="section-pad-sm">
      <div className="container">
        {/* Stat grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 'clamp(0.75rem, 2vw, 1.25rem)',
          marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
        }}>
          <style>{`@media(min-width:640px){ .stats-grid { grid-template-columns: repeat(4,1fr) !important; } }`}</style>
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                background: 'rgba(10,31,16,0.75)',
                border: '1px solid rgba(34,197,94,0.1)',
                borderRadius: 16, padding: 'clamp(1rem, 3vw, 1.5rem)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', marginBottom: 8 }}>{s.icon}</div>
              <div style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 'clamp(1.6rem, 4.5vw, 2.4rem)',
                fontWeight: 900, color: s.color, lineHeight: 1, marginBottom: 4,
              }}>
                <Counter to={s.value} suffix={s.suffix} run={inView} />
              </div>
              <p style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.75rem)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.4)', margin: 0 }}>
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Carbon bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{
            background: 'rgba(22,101,52,0.18)',
            border: '1px solid rgba(34,197,94,0.12)',
            borderRadius: 16,
            padding: 'clamp(1rem, 3vw, 1.5rem)',
            display: 'flex', flexDirection: 'column', gap: 12,
          }}
        >
          <style>{`@media(min-width:640px){ .carbon-row { flex-direction: row !important; align-items: center !important; } }`}</style>
          <div className="carbon-row" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ flexShrink: 0 }}>
              <p style={{ fontWeight: 700, color: '#fff', fontSize: 'clamp(0.9rem, 2vw, 1rem)', margin: '0 0 2px' }}>🌍 Carbon Offset Progress</p>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', margin: 0 }}>524.8 tonnes of CO₂ absorbed this year</p>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ height: 8, borderRadius: 9999, background: 'rgba(22,101,52,0.5)', overflow: 'hidden', marginBottom: 6 }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '68%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
                  style={{ height: '100%', borderRadius: 9999, background: 'linear-gradient(90deg,#15803d,#4ade80)' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>
                <span>0 tonnes</span>
                <span style={{ color: '#4ade80', fontWeight: 600 }}>68% of annual goal</span>
              </div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900, color: '#4ade80', margin: 0, lineHeight: 1 }}>68%</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
