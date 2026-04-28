'use client';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

const stats = [
  { label: 'Total Trees Planted', value: 1247, change: '+143 this month', color: '#4ade80', icon: '🌳' },
  { label: 'Active Volunteers',   value: 18,   change: '+2 this week',    color: '#60a5fa', icon: '👷' },
  { label: 'Tasks Completed',     value: 89,   change: '74% completion',  color: '#22c55e', icon: '✅' },
  { label: 'CO₂ Offset (kg)',    value: 26187, change: '+3003 this month', color: '#34d399', icon: '🌍' },
];

const monthly = [
  { month: 'Jan', trees: 180 }, { month: 'Feb', trees: 210 },
  { month: 'Mar', trees: 175 }, { month: 'Apr', trees: 245 },
  { month: 'May', trees: 290 }, { month: 'Jun', trees: 147 },
];
const max = Math.max(...monthly.map(m => m.trees));

const topVols = [
  { name: 'Priya Singh',   trees: 31, rating: 5.0, region: 'Jaipur',  icon: '👩‍🌾' },
  { name: 'Aarav Kumar',   trees: 22, rating: 4.8, region: 'Jaipur',  icon: '👷' },
  { name: 'Sanjay Rawat',  trees: 18, rating: 4.5, region: 'Bikaner', icon: '👷' },
  { name: 'Anita Kumari',  trees: 14, rating: 4.6, region: 'Alwar',   icon: '👩‍🌾' },
];

export default function StaffAnalyticsPage() {
  return (
    <DashboardShell role="staff" pageTitle="Analytics" breadcrumbs={['Dashboard', 'Staff', 'Analytics']}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.2rem,3vw,1.5rem)', color: '#fff', margin: '0 0 1.5rem' }}>📊 Analytics</h2>

        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,200px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <div style={{ padding: '1.25rem', borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.10)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 22 }}>{s.icon}</span>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.6rem', color: s.color, lineHeight: 1 }}>{s.value.toLocaleString()}</div>
                </div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>{s.label}</div>
                <div style={{ fontSize: '0.65rem', color: s.color, marginTop: 4, fontWeight: 600 }}>↑ {s.change}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: '1.25rem' }}>
          {/* Bar Chart */}
          <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', padding: '1.5rem' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff', marginBottom: '1.5rem' }}>🌳 Trees Planted per Month</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 140 }}>
              {monthly.map((m, i) => {
                const pct = (m.trees / max) * 100;
                return (
                  <div key={m.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <div style={{ fontSize: '0.65rem', color: '#4ade80', fontWeight: 700 }}>{m.trees}</div>
                    <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end', height: 100 }}>
                      <motion.div
                        initial={{ height: 0 }} animate={{ height: `${pct}%` }}
                        transition={{ duration: 0.7, delay: i * 0.1, ease: 'easeOut' }}
                        style={{ width: '100%', borderRadius: '6px 6px 0 0', background: 'linear-gradient(180deg,#4ade80,#22c55e)', boxShadow: '0 0 8px rgba(34,197,94,0.3)', alignSelf: 'flex-end' }}
                      />
                    </div>
                    <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.4)' }}>{m.month}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Volunteers */}
          <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(34,197,94,0.08)' }}>
              <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>🏆 Top Volunteers</div>
            </div>
            {topVols.map((v, i) => (
              <div key={v.name} style={{ padding: '12px 18px', borderBottom: '1px solid rgba(34,197,94,0.05)', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: i === 0 ? 'rgba(245,158,11,0.15)' : 'rgba(59,130,246,0.1)', border: `1px solid ${i === 0 ? 'rgba(245,158,11,0.3)' : 'rgba(59,130,246,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: i === 0 ? '#f59e0b' : '#60a5fa', flexShrink: 0 }}>#{i + 1}</div>
                <span style={{ fontSize: 20 }}>{v.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.85rem' }}>{v.name}</div>
                  <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>📍 {v.region} · ⭐ {v.rating}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.1rem', color: '#4ade80' }}>{v.trees}</div>
                  <div style={{ fontSize: '0.58rem', color: 'rgba(255,255,255,0.3)' }}>trees</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </DashboardShell>
  );
}
