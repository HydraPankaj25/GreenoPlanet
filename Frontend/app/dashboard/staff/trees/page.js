'use client';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

const trees = [
  { id: 'TRE-0921', name: 'Neem Tree',   height: 142, status: 'healthy',     location: 'Jaipur – Sector 12', volunteer: 'Aarav Kumar',   campaign: 'Rajasthan Green Drive',  planted: '10 Jan 2024', icon: '🌿' },
  { id: 'TRE-0917', name: 'Gulmohar',    height: 176, status: 'healthy',     location: 'Ajmer, RJ',           volunteer: 'Sanjay Rawat',  campaign: 'Desert Greening',        planted: '22 Jan 2024', icon: '🌸' },
  { id: 'TRE-0904', name: 'Banyan Tree', height: 63,  status: 'growing',     location: 'Bikaner, RJ',         volunteer: 'Sanjay Rawat',  campaign: 'Desert Greening',        planted: '05 Mar 2024', icon: '🌳' },
  { id: 'TRE-0899', name: 'Peepal Tree', height: 45,  status: 'needs_water', location: 'Alwar, RJ',           volunteer: 'Anita Kumari',  campaign: 'Aravalli Restoration',   planted: '18 Mar 2024', icon: '🍃' },
  { id: 'TRE-0887', name: 'Mango Tree',  height: 18,  status: 'planted',     location: 'Jaipur – Park',       volunteer: 'Priya Singh',   campaign: 'Rajasthan Green Drive',  planted: '01 Apr 2024', icon: '🥭' },
  { id: 'TRE-0865', name: 'Peepal Tree', height: 98,  status: 'healthy',     location: 'Kota, RJ',            volunteer: 'Deepak Meena',  campaign: 'River Bank Plantation',  planted: '06 Feb 2024', icon: '🍃' },
];

const statusCfg = {
  healthy:     { label: 'Healthy',      color: '#22c55e', bg: 'rgba(34,197,94,0.12)'  },
  growing:     { label: 'Growing',      color: '#84cc16', bg: 'rgba(132,204,22,0.12)' },
  planted:     { label: 'Just Planted', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  needs_water: { label: 'Needs Water',  color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
};

export default function StaffTreesPage() {
  return (
    <DashboardShell role="staff" pageTitle="Tree Registry" breadcrumbs={['Dashboard', 'Staff', 'Trees']}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.2rem,3vw,1.5rem)', color: '#fff', margin: '0 0 4px' }}>🌳 Tree Registry</h2>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>{trees.length} trees tracked across all campaigns</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ padding: '9px 18px', borderRadius: 11, fontWeight: 700, fontSize: '0.82rem', background: 'rgba(34,197,94,0.1)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)', cursor: 'pointer' }}>
              📥 Export CSV
            </button>
          </div>
        </div>

        {/* Summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,150px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          {[
            { l: 'Total Trees',  v: trees.length,                                         icon: '🌳', color: '#4ade80' },
            { l: 'Healthy',      v: trees.filter(t => t.status === 'healthy').length,      icon: '✅', color: '#22c55e' },
            { l: 'Needs Water',  v: trees.filter(t => t.status === 'needs_water').length,  icon: '💧', color: '#f59e0b' },
            { l: 'Avg Height',   v: `${Math.round(trees.reduce((a,t) => a + t.height, 0) / trees.length)} cm`, icon: '📏', color: '#60a5fa' },
          ].map((s, i) => (
            <motion.div key={s.l} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <div style={{ padding: '1rem 1.2rem', borderRadius: 14, background: '#071209', border: '1px solid rgba(34,197,94,0.10)' }}>
                <span style={{ fontSize: 20 }}>{s.icon}</span>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.3rem', color: s.color, lineHeight: 1, marginTop: 6 }}>{s.v}</div>
                <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>{s.l}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Table */}
        <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' }}>
          {/* Table header */}
          <div style={{ padding: '10px 18px', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 2fr 1fr', gap: 10 }}>
            {['Tree', 'Height', 'Status', 'Volunteer / Campaign', 'Planted'].map(h => (
              <div key={h} style={{ fontSize: '0.62rem', fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em' }}>{h.toUpperCase()}</div>
            ))}
          </div>
          {trees.map((t, i) => {
            const sc = statusCfg[t.status] || statusCfg.planted;
            return (
              <motion.div key={t.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
                <div style={{ padding: '12px 18px', borderBottom: '1px solid rgba(34,197,94,0.04)', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 2fr 1fr', gap: 10, alignItems: 'center' }}
                  onMouseOver={e => e.currentTarget.style.background = 'rgba(34,197,94,0.03)'}
                  onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 18 }}>{t.icon}</span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.83rem' }}>{t.name}</div>
                      <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.35)' }}>#{t.id} · {t.location}</div>
                    </div>
                  </div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#4ade80' }}>{t.height} cm</div>
                  <div><span style={{ fontSize: '0.62rem', fontWeight: 700, padding: '2px 8px', borderRadius: 9999, background: sc.bg, color: sc.color }}>{sc.label}</span></div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>👷 {t.volunteer}</div>
                    <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>📣 {t.campaign}</div>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)' }}>{t.planted}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </DashboardShell>
  );
}
