'use client';

import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

const monthly = [
  { month: 'Jul',  donations: 28, trees: 560, donors: 42 },
  { month: 'Aug',  donations: 35, trees: 700, donors: 58 },
  { month: 'Sep',  donations: 30, trees: 600, donors: 50 },
  { month: 'Oct',  donations: 42, trees: 840, donors: 65 },
  { month: 'Nov',  donations: 58, trees: 1160, donors: 80 },
  { month: 'Dec',  donations: 72, trees: 1440, donors: 92 },
  { month: 'Jan',  donations: 65, trees: 1300, donors: 85 },
  { month: 'Feb',  donations: 80, trees: 1600, donors: 110 },
  { month: 'Mar',  donations: 91, trees: 1820, donors: 125 },
  { month: 'Apr',  donations: 100, trees: 2000, donors: 140 },
];

const topDonors = [
  { rank: 1, name: 'Ananya Singh',  amount: '₹42,500', trees: 42, state: 'Delhi' },
  { rank: 2, name: 'Priya Sharma',  amount: '₹38,000', trees: 38, state: 'Mumbai' },
  { rank: 3, name: 'Kavita Rao',    amount: '₹31,200', trees: 31, state: 'Bangalore' },
  { rank: 4, name: 'Rahul Mehta',   amount: '₹22,500', trees: 22, state: 'Pune' },
  { rank: 5, name: 'Vikram Patel',  amount: '₹18,000', trees: 18, state: 'Ahmedabad' },
];

const stateData = [
  { state: 'Rajasthan', trees: 820, pct: 82 },
  { state: 'Uttar Pradesh', trees: 640, pct: 64 },
  { state: 'Maharashtra', trees: 590, pct: 59 },
  { state: 'Madhya Pradesh', trees: 480, pct: 48 },
  { state: 'Karnataka', trees: 310, pct: 31 },
  { state: 'Others', trees: 972, pct: 97 },
];

export default function AnalyticsPage() {
  const maxDon = Math.max(...monthly.map((m) => m.donations));

  return (
    <DashboardShell
      role="super-admin"
      pageTitle="Analytics & Reports"
      breadcrumbs={['Dashboard', 'Super Admin', 'Analytics']}
    >
      {/* Summary KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,200px),1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
        {[
          { l: 'Total Revenue',     v: '₹48,23,000', sub: '+38% YoY',  color: '#f59e0b', icon: '💰' },
          { l: 'Trees Planted',     v: '50,000+',     sub: 'All Time',  color: '#22c55e', icon: '🌳' },
          { l: 'Avg. Donation',     v: '₹3,870',      sub: 'Per donor', color: '#a78bfa', icon: '📈' },
          { l: 'Conversion Rate',   v: '68.4%',        sub: 'Visit→Donate', color: '#38bdf8', icon: '🎯' },
          { l: 'Carbon Offset',     v: '1,200 T',      sub: 'CO₂ saved', color: '#84cc16', icon: '🌿' },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <div style={{
              padding: '1.25rem', borderRadius: 16, background: '#071209',
              border: '1px solid rgba(34,197,94,0.10)', borderTop: `3px solid ${s.color}`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <span style={{ fontSize: 22 }}>{s.icon}</span>
                <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '2px 8px', borderRadius: 9999, background: 'rgba(34,197,94,0.1)', color: '#4ade80' }}>{s.sub}</span>
              </div>
              <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.3rem,3vw,1.7rem)', color: s.color, lineHeight: 1, marginBottom: 4 }}>{s.v}</div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>{s.l}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,340px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>

        {/* Monthly Donations Bar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div style={{ padding: '1.5rem', borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.1)', height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>Donation Volume</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Monthly count — last 10 months</div>
              </div>
              <select style={{ fontSize: '0.72rem', padding: '4px 10px', borderRadius: 8, background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.12)', color: '#fff', outline: 'none' }}>
                <option style={{ background: '#071209' }}>This Year</option>
                <option style={{ background: '#071209' }}>Last Year</option>
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 140 }}>
              {monthly.map((d, i) => (
                <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                  <motion.div
                    initial={{ height: 0 }} animate={{ height: `${(d.donations / maxDon) * 100}%` }}
                    transition={{ duration: 0.7, delay: 0.35 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      width: '100%', borderRadius: '5px 5px 0 0',
                      background: i >= monthly.length - 3
                        ? 'linear-gradient(180deg,#22c55e,#15803d)'
                        : 'rgba(34,197,94,0.22)',
                      cursor: 'pointer', position: 'relative',
                    }}
                    title={`${d.month}: ${d.donations} donations`}
                  />
                  <span style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>{d.month}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Trees per state */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <div style={{ padding: '1.5rem', borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.1)', height: '100%' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff', marginBottom: 4 }}>State-wise Impact</div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginBottom: '1.25rem' }}>Top regions by trees planted</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {stateData.map((s, i) => (
                <div key={s.state}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>📍 {s.state}</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#4ade80' }}>{s.trees.toLocaleString()}</span>
                  </div>
                  <div style={{ height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }} animate={{ width: `${s.pct}%` }}
                      transition={{ duration: 0.7, delay: 0.4 + i * 0.08 }}
                      style={{ height: '100%', borderRadius: 3, background: `hsl(${130 - i * 12},65%,${50 - i * 3}%)` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Top Donors Leaderboard */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
        <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>🏆 Top Donors Leaderboard</div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>By total donation amount</div>
            </div>
            <button style={{ padding: '6px 14px', borderRadius: 8, fontSize: '0.72rem', fontWeight: 700, color: '#4ade80', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)', cursor: 'pointer' }}>
              Export CSV
            </button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(34,197,94,0.06)', background: 'rgba(34,197,94,0.02)' }}>
                {['Rank', 'Donor', 'Amount', 'Trees', 'State'].map((h) => (
                  <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topDonors.map((d) => {
                const medalColors = ['#f59e0b', '#9ca3af', '#b45309'];
                const medal = d.rank <= 3 ? ['🥇', '🥈', '🥉'][d.rank - 1] : d.rank;
                return (
                  <tr key={d.rank}
                    style={{ borderBottom: '1px solid rgba(34,197,94,0.04)', transition: 'background 0.15s' }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(34,197,94,0.03)'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '14px 16px', fontSize: '1rem' }}>{medal}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 600, color: '#fff' }}>{d.name}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: '#fbbf24' }}>{d.amount}</td>
                    <td style={{ padding: '14px 16px', color: '#4ade80', fontWeight: 600 }}>🌳 {d.trees}</td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.5)' }}>📍 {d.state}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </DashboardShell>
  );
}
