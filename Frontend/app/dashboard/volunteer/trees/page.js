'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

const trees = [
  { id: 'TRE-0921', name: 'Neem Tree',    height: 142, status: 'healthy',     location: 'Jaipur – Sector 12',  daysOld: 105, campaign: 'Rajasthan Green Drive',  planted: '10 Jan 2024', icon: '🌿', lastWatered: '2d ago', photos: 8  },
  { id: 'TRE-0917', name: 'Gulmohar',     height: 176, status: 'healthy',     location: 'Ajmer, RJ',            daysOld: 93,  campaign: 'Desert Greening',        planted: '22 Jan 2024', icon: '🌸', lastWatered: '1d ago', photos: 12 },
  { id: 'TRE-0904', name: 'Banyan Tree',  height: 63,  status: 'growing',     location: 'Bikaner, RJ',          daysOld: 50,  campaign: 'Desert Greening',        planted: '05 Mar 2024', icon: '🌳', lastWatered: '3d ago', photos: 4  },
  { id: 'TRE-0899', name: 'Peepal Tree',  height: 45,  status: 'needs_water', location: 'Alwar, RJ',            daysOld: 37,  campaign: 'Aravalli Restoration',   planted: '18 Mar 2024', icon: '🍃', lastWatered: '6d ago', photos: 2  },
  { id: 'TRE-0887', name: 'Mango Tree',   height: 18,  status: 'planted',     location: 'Jaipur – Park',        daysOld: 23,  campaign: 'Rajasthan Green Drive',  planted: '01 Apr 2024', icon: '🥭', lastWatered: 'Today',  photos: 1  },
  { id: 'TRE-0865', name: 'Peepal Tree',  height: 98,  status: 'healthy',     location: 'Kota, RJ',             daysOld: 78,  campaign: 'River Bank Plantation',  planted: '06 Feb 2024', icon: '🍃', lastWatered: '1d ago', photos: 6  },
];

const statusCfg = {
  healthy:     { label: 'Healthy',      color: '#22c55e', bg: 'rgba(34,197,94,0.12)',  dot: '#22c55e' },
  growing:     { label: 'Growing',      color: '#84cc16', bg: 'rgba(132,204,22,0.12)', dot: '#84cc16' },
  planted:     { label: 'Just Planted', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', dot: '#3b82f6' },
  needs_water: { label: 'Needs Water',  color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', dot: '#f59e0b' },
};

export default function VolunteerTreesPage() {
  const [selected, setSelected] = useState(null);
  const totalCO2 = trees.reduce((a, t) => a + Math.round(t.height * 0.12), 0);

  return (
    <DashboardShell role="volunteer" pageTitle="My Trees" breadcrumbs={['Dashboard', 'Volunteer', 'My Trees']}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>

        {/* Header */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.2rem,3vw,1.6rem)', color: '#fff', margin: '0 0 4px' }}>🌳 Trees I Planted</h2>
          <p style={{ margin: 0, fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)' }}>Live growth tracking for all {trees.length} trees</p>
        </div>

        {/* Summary row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,150px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          {[
            { l: 'Total Trees',  v: trees.length,                                                icon: '🌳', color: '#4ade80' },
            { l: 'Healthy',      v: trees.filter(t => t.status === 'healthy').length,            icon: '✅', color: '#22c55e' },
            { l: 'Need Water',   v: trees.filter(t => t.status === 'needs_water').length,        icon: '💧', color: '#f59e0b' },
            { l: 'CO₂ Saved',   v: `${totalCO2} kg`,                                             icon: '🌍', color: '#34d399' },
          ].map((s, i) => (
            <motion.div key={s.l} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <div style={{ padding: '1rem 1.2rem', borderRadius: 14, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', boxSizing: 'border-box' }}>
                <span style={{ fontSize: 20 }}>{s.icon}</span>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.35rem', color: s.color, lineHeight: 1, marginTop: 6 }}>{s.v}</div>
                <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>{s.l}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tree Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,280px),1fr))', gap: '1rem' }}>
          {trees.map((t, i) => {
            const sc = statusCfg[t.status] || statusCfg.planted;
            const isSelected = selected === t.id;
            return (
              <motion.div key={t.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <div onClick={() => setSelected(isSelected ? null : t.id)} style={{
                  borderRadius: 16, background: '#071209',
                  border: `1px solid ${isSelected ? 'rgba(34,197,94,0.35)' : 'rgba(34,197,94,0.10)'}`,
                  overflow: 'hidden', cursor: 'pointer',
                  transition: 'border-color 0.2s, transform 0.15s', transform: isSelected ? 'none' : undefined,
                }}
                  onMouseOver={e => { if (!isSelected) e.currentTarget.style.borderColor = 'rgba(34,197,94,0.22)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseOut={e => { if (!isSelected) e.currentTarget.style.borderColor = 'rgba(34,197,94,0.10)'; e.currentTarget.style.transform = 'none'; }}
                >
                  {/* Card top */}
                  <div style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 13, background: `${sc.color}14`, border: `1px solid ${sc.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{t.icon}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem' }}>{t.name}</div>
                      <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>#{t.id} · {t.daysOld} days old</div>
                      <div style={{ marginTop: 6 }}>
                        <span style={{ fontSize: '0.62rem', fontWeight: 700, padding: '2px 8px', borderRadius: 9999, background: sc.bg, color: sc.color }}>
                          <span style={{ display: 'inline-block', width: 5, height: 5, borderRadius: '50%', background: sc.dot, marginRight: 4, verticalAlign: 'middle' }} />
                          {sc.label}
                        </span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.4rem', color: '#4ade80', lineHeight: 1 }}>{t.height}</div>
                      <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)' }}>cm tall</div>
                    </div>
                  </div>

                  {/* Expanded details */}
                  {isSelected && (
                    <div style={{ borderTop: '1px solid rgba(34,197,94,0.08)', padding: '14px 16px' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
                        {[
                          ['📍 Location', t.location],
                          ['📣 Campaign', t.campaign],
                          ['🌱 Planted',  t.planted],
                          ['💧 Watered',  t.lastWatered],
                          ['📸 Photos',   `${t.photos} uploaded`],
                          ['🌍 CO₂',     `~${Math.round(t.height * 0.12)} kg`],
                        ].map(([lbl, val]) => (
                          <div key={lbl} style={{ padding: '8px 10px', borderRadius: 9, background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.08)' }}>
                            <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)', marginBottom: 2 }}>{lbl}</div>
                            <div style={{ fontSize: '0.75rem', color: '#fff', fontWeight: 600 }}>{val}</div>
                          </div>
                        ))}
                      </div>
                      <button style={{ width: '100%', padding: '8px', borderRadius: 9, fontWeight: 700, fontSize: '0.78rem', background: 'rgba(34,197,94,0.1)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)', cursor: 'pointer' }}>
                        📸 Upload Growth Photo
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </DashboardShell>
  );
}
