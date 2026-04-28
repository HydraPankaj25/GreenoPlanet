'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';

const myTrees = [
  { id: 'TRE-0921', name: 'Neem Tree',   status: 'healthy',     height: 142, planted: '10 Jan 2024', location: 'Jaipur, RJ',    volunteer: 'Aarav Kumar',  lastUpdate: '2 days ago', icon: '🌿' },
  { id: 'TRE-0917', name: 'Gulmohar',    status: 'healthy',     height: 176, planted: '22 Jan 2024', location: 'Hyderabad, TS', volunteer: 'Sanjay Rawat', lastUpdate: '5 days ago', icon: '🌸' },
  { id: 'TRE-0904', name: 'Banyan Tree', status: 'growing',     height: 63,  planted: '05 Mar 2024', location: 'Bhopal, MP',    volunteer: 'Aarav Kumar',  lastUpdate: '1 week ago', icon: '🌳' },
  { id: 'TRE-0899', name: 'Peepal Tree', status: 'needs_water', height: 45,  planted: '18 Mar 2024', location: 'Varanasi, UP',  volunteer: 'Vikram Patel', lastUpdate: '3 days ago', icon: '🍃' },
  { id: 'TRE-0887', name: 'Mango Tree',  status: 'planted',     height: 18,  planted: '01 Apr 2024', location: 'Nashik, MH',    volunteer: 'Sanjay Rawat', lastUpdate: 'Yesterday',  icon: '🥭' },
];

const recentDonations = [
  { id: 'DON-8820', amount: 5000,  trees: 5, date: '10 Apr 2024', status: 'success' },
  { id: 'DON-8715', amount: 2500,  trees: 2, date: '18 Mar 2024', status: 'success' },
  { id: 'DON-8601', amount: 10000, trees: 10, date: '22 Jan 2024', status: 'success' },
];

const statusCfg = {
  healthy:     { label: 'Healthy',     color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
  growing:     { label: 'Growing',     color: '#84cc16', bg: 'rgba(132,204,22,0.12)' },
  planted:     { label: 'Just Planted',color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  needs_water: { label: 'Needs Water', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
};

const activities = [
  { icon: '📸', text: 'New growth photo added for Neem Tree',   time: '2h ago',  color: '#22c55e' },
  { icon: '💧', text: 'Gulmohar was watered by Sanjay Rawat',  time: '1d ago',  color: '#3b82f6' },
  { icon: '📏', text: 'Banyan Tree height updated to 63 cm',    time: '3d ago',  color: '#a78bfa' },
  { icon: '⚠️', text: 'Peepal Tree needs urgent watering',      time: '3d ago',  color: '#f59e0b' },
  { icon: '🌱', text: 'Mango Tree successfully planted!',        time: '5d ago',  color: '#4ade80' },
];

export default function DonorDashboard() {
  const totalTrees    = myTrees.length;
  const totalDonated  = recentDonations.reduce((a, d) => a + d.amount, 0);
  const co2Saved      = (totalTrees * 21).toFixed(0);   // ~21 kg CO₂/tree/year
  const healthyTrees  = myTrees.filter((t) => t.status === 'healthy').length;

  return (
    <DashboardShell
      role="donor"
      pageTitle="My Dashboard"
      breadcrumbs={['Dashboard', 'Donor']}
    >
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        style={{
          padding: 'clamp(1.25rem,3vw,2rem)', borderRadius: 18, marginBottom: '1.5rem',
          background: 'linear-gradient(135deg, rgba(34,197,94,0.10) 0%, rgba(132,204,22,0.06) 100%)',
          border: '1px solid rgba(34,197,94,0.18)',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem',
        }}
      >
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#4ade80', letterSpacing: '0.12em', marginBottom: 6 }}>
            💰 DONOR PORTAL
          </div>
          <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.4rem,4vw,2rem)', color: '#fff', margin: '0 0 6px', letterSpacing: '-0.01em' }}>
            Good evening, Priya! 🌿
          </h1>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)' }}>
            Your {totalTrees} trees are growing across India. Thank you for making a difference.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link href="/dashboard/donor/my-trees">
            <button style={{
              padding: '10px 22px', borderRadius: 12, fontWeight: 700, fontSize: '0.88rem',
              background: 'linear-gradient(135deg,#22c55e,#4ade80)', color: '#000', border: 'none', cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(34,197,94,0.3)',
            }}>🌳 View My Trees</button>
          </Link>
          <Link href="/donate">
            <button style={{
              padding: '10px 20px', borderRadius: 12, fontWeight: 600, fontSize: '0.88rem',
              background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.8)',
              border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer',
            }}>💚 Donate Again</button>
          </Link>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,170px), 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { l: 'Trees Funded',    v: totalTrees,       unit: '',       color: '#4ade80', icon: '🌳', href: '/dashboard/donor/my-trees'  },
          { l: 'Total Donated',   v: `₹${totalDonated.toLocaleString()}`, unit: '', color: '#fbbf24', icon: '💰', href: '/dashboard/donor/donations' },
          { l: 'Healthy Trees',   v: healthyTrees,     unit: '',       color: '#22c55e', icon: '✅', href: '/dashboard/donor/my-trees'  },
          { l: 'CO₂ Offset',      v: co2Saved,         unit: ' kg',   color: '#34d399', icon: '🌍', href: '/dashboard/donor/impact'    },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <Link href={s.href} style={{ textDecoration: 'none' }}>
              <div style={{
                padding: '1.1rem 1.25rem', borderRadius: 16, background: '#071209',
                border: '1px solid rgba(34,197,94,0.10)', cursor: 'pointer',
                transition: 'border-color 0.2s, transform 0.2s', height: '100%', boxSizing: 'border-box',
              }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = 'rgba(34,197,94,0.25)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = 'rgba(34,197,94,0.10)'; e.currentTarget.style.transform = 'none'; }}
              >
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontSize: 22 }}>{s.icon}</span>
                  <div>
                    <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.45rem', color: s.color, lineHeight: 1 }}>
                      {s.v}{s.unit}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600, marginTop: 3 }}>{s.l}</div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,320px), 1fr))', gap: '1.25rem' }}>

        {/* My Trees - preview */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden', height: '100%' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>🌳 My Trees</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Real-time growth status</div>
              </div>
              <Link href="/dashboard/donor/my-trees">
                <button style={{ fontSize: '0.75rem', color: '#4ade80', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)', padding: '5px 12px', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>View all →</button>
              </Link>
            </div>
            {myTrees.slice(0, 4).map((t) => {
              const sc = statusCfg[t.status] || statusCfg.planted;
              return (
                <div key={t.id} style={{ padding: '12px 16px', borderBottom: '1px solid rgba(34,197,94,0.04)', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 22 }}>{t.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.85rem' }}>{t.name}</div>
                    <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>📍 {t.location}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '2px 8px', borderRadius: 9999, background: sc.bg, color: sc.color }}>{sc.label}</span>
                    <div style={{ fontSize: '0.62rem', color: '#4ade80', fontWeight: 700, marginTop: 3 }}>{t.height} cm</div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Activity Feed */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>⚡ Recent Activity</div>
                <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#4ade80', letterSpacing: '0.1em', background: 'rgba(34,197,94,0.1)', padding: '2px 8px', borderRadius: 9999 }}>● LIVE</span>
              </div>
              {activities.map((a, i) => (
                <div key={i} style={{ padding: '11px 16px', borderBottom: '1px solid rgba(34,197,94,0.04)', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 9, background: `${a.color}14`, border: `1px solid ${a.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>{a.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.4 }}>{a.text}</p>
                    <p style={{ margin: '2px 0 0', fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)' }}>{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Donations */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }}>
            <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>💰 Recent Donations</div>
                <Link href="/dashboard/donor/donations">
                  <button style={{ fontSize: '0.72rem', color: '#4ade80', background: 'none', border: 'none', cursor: 'pointer' }}>View all →</button>
                </Link>
              </div>
              {recentDonations.map((d) => (
                <div key={d.id} style={{ padding: '12px 16px', borderBottom: '1px solid rgba(34,197,94,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontWeight: 600, color: '#fbbf24', fontSize: '0.9rem' }}>₹{d.amount.toLocaleString()}</div>
                    <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>🌳 {d.trees} trees · {d.date}</div>
                  </div>
                  <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '3px 9px', borderRadius: 9999, background: 'rgba(34,197,94,0.12)', color: '#4ade80' }}>✅ Success</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardShell>
  );
}
