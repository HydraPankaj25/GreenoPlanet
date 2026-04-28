'use client';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

const trees = [
  { name: 'Neem Tree',   co2: 2.98, height: 142, icon: '🌿', months: 4 },
  { name: 'Gulmohar',   co2: 3.70, height: 176, icon: '🌸', months: 3 },
  { name: 'Banyan Tree', co2: 1.32, height: 63,  icon: '🌳', months: 2 },
  { name: 'Peepal Tree', co2: 0.95, height: 45,  icon: '🍃', months: 1 },
  { name: 'Mango Tree',  co2: 0.38, height: 18,  icon: '🥭', months: 0.5 },
];

const totalCo2   = trees.reduce((a, t) => a + t.co2, 0).toFixed(2);
const avgHeight  = Math.round(trees.reduce((a, t) => a + t.height, 0) / trees.length);
const carTripsEq = Math.round(parseFloat(totalCo2) / 0.12); // ~120g CO₂ per km

export default function ImpactPage() {
  return (
    <DashboardShell role="donor" pageTitle="My Impact" breadcrumbs={['Dashboard', 'Donor', 'My Impact']}>
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} style={{
        padding: '2rem', borderRadius: 20, marginBottom: '1.5rem',
        background: 'linear-gradient(135deg,rgba(34,197,94,0.12),rgba(132,204,22,0.06))',
        border: '1px solid rgba(34,197,94,0.18)', textAlign: 'center',
      }}>
        <div style={{ fontSize: 52, marginBottom: 12 }}>🌍</div>
        <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)', color: '#fff', margin: '0 0 8px' }}>
          You've offset <span style={{ color: '#4ade80' }}>{totalCo2} kg</span> of CO₂
        </h1>
        <p style={{ margin: 0, fontSize: '1rem', color: 'rgba(255,255,255,0.55)' }}>
          Equivalent to saving <strong style={{ color: '#fff' }}>{carTripsEq} km</strong> of car travel 🚗
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,180px),1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
        {[
          { l: 'Trees Planted', v: trees.length,  icon: '🌳', color: '#4ade80' },
          { l: 'CO₂ Offset',    v: `${totalCo2}kg`, icon: '🌍', color: '#34d399' },
          { l: 'Avg Height',    v: `${avgHeight}cm`, icon: '📏', color: '#a78bfa' },
          { l: 'Car km Saved',  v: carTripsEq,      icon: '🚗', color: '#60a5fa' },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <div style={{ padding: '1.1rem', borderRadius: 14, background: '#071209', border: '1px solid rgba(34,197,94,0.1)', display: 'flex', gap: 12, alignItems: 'center' }}>
              <span style={{ fontSize: 24 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.4rem', color: s.color, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600, marginTop: 2 }}>{s.l}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.1)', overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(34,197,94,0.08)' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>🌱 Per-Tree Impact</div>
          </div>
          {trees.map((t, i) => (
            <div key={t.name} style={{ padding: '14px 20px', borderBottom: '1px solid rgba(34,197,94,0.04)', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 22 }}>{t.icon}</span>
              <div style={{ flex: 1, minWidth: 120 }}>
                <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.88rem' }}>{t.name}</div>
                <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Height: {t.height} cm · Age: {t.months} mo.</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, color: '#4ade80', fontSize: '0.95rem' }}>{t.co2} kg</div>
                  <div style={{ fontSize: '0.63rem', color: 'rgba(255,255,255,0.35)' }}>CO₂/year</div>
                </div>
                <div style={{ width: 80, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)' }}>
                  <div style={{ width: `${(t.co2 / 3.70) * 100}%`, height: '100%', background: `hsl(${130 - i * 20},65%,50%)`, borderRadius: 2 }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </DashboardShell>
  );
}
