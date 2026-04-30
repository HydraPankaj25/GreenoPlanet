'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

/* ── KPI data ─────────────────────────────────────────── */
const kpis = [
  { label: 'Total Donations', value: '₹4,82,300', change: '+12.4%', up: true, icon: '💰', color: '#f59e0b', sub: 'vs last month' },
  { label: 'Trees Planted', value: '3,812', change: '+8.1%', up: true, icon: '🌳', color: '#22c55e', sub: 'this season' },
  { label: 'Active Volunteers', value: '284', change: '+5.2%', up: true, icon: '👷', color: '#3b82f6', sub: 'on field' },
  { label: 'Total Donors', value: '1,247', change: '+3.8%', up: true, icon: '💎', color: '#a78bfa', sub: 'all time' },
  { label: 'Pending Tasks', value: '47', change: '-18.3%', up: false, icon: '📋', color: '#fb923c', sub: 'to assign' },
  { label: 'Trees Need Water', value: '23', change: '+4', up: false, icon: '💧', color: '#38bdf8', sub: 'urgent alert' },
];

/* ── Recent Donations ──────────────────────────────────── */
const recentDonations = [
  { id: 'DON-8821', donor: 'Priya Sharma', amount: '₹5,000', trees: 5, status: 'success', time: '2m ago', avatar: 'PS' },
  { id: 'DON-8820', donor: 'Rahul Mehta', amount: '₹2,500', trees: 2, status: 'success', time: '18m ago', avatar: 'RM' },
  { id: 'DON-8819', donor: 'Ananya Singh', amount: '₹10,000', trees: 10, status: 'success', time: '1h ago', avatar: 'AS' },
  { id: 'DON-8818', donor: 'Vikram Patel', amount: '₹1,000', trees: 1, status: 'pending', time: '2h ago', avatar: 'VP' },
  { id: 'DON-8817', donor: 'Kavita Rao', amount: '₹7,500', trees: 7, status: 'success', time: '4h ago', avatar: 'KR' },
];

/* ── Recent Activity ───────────────────────────────────── */
const recentActivity = [
  { text: 'Tree #TRE-0921 marked as Healthy', time: '5m ago', type: 'tree', icon: '🌳' },
  { text: 'Volunteer Aarav Kumar completed task', time: '22m ago', type: 'task', icon: '✅' },
  { text: 'New campaign "Monsoon Drive 2025" created', time: '1h ago', type: 'cms', icon: '📣' },
  { text: 'Feedback from Priya Sharma (⭐ 5)', time: '2h ago', type: 'feedback', icon: '⭐' },
  { text: '12 trees flagged: Needs Water in Rajasthan', time: '3h ago', type: 'alert', icon: '⚠️' },
  { text: 'Staff Meera updated 8 tree statuses', time: '5h ago', type: 'user', icon: '🧑‍💼' },
];

/* ── Tree Status Distribution ─────────────────────────── */
const treeStats = [
  { label: 'Healthy', count: 2104, pct: 55, color: '#22c55e' },
  { label: 'Growing', count: 1012, pct: 27, color: '#4ade80' },
  { label: 'Planted', count: 468, pct: 12, color: '#84cc16' },
  { label: 'Needs Water', count: 228, pct: 6, color: '#f59e0b' },
];

/* ── Monthly donation bar chart data ─────────────────── */
const monthlyData = [
  { month: 'Nov', val: 58 }, { month: 'Dec', val: 72 }, { month: 'Jan', val: 65 },
  { month: 'Feb', val: 80 }, { month: 'Mar', val: 91 }, { month: 'Apr', val: 100 },
];

/* ── Quick Actions ────────────────────────────────────── */
const quickActions = [
  { label: 'Add User', icon: '➕', color: '#3b82f6', href: '/dashboard/super-admin/users' },
  { label: 'Add Tree', icon: '🌱', color: '#22c55e', href: '/dashboard/super-admin/trees' },
  { label: 'New Campaign', icon: '📣', color: '#f59e0b', href: '/dashboard/super-admin/campaigns' },
  { label: 'Edit CMS', icon: '🖥️', color: '#a78bfa', href: '/dashboard/super-admin/cms' },
  { label: 'View Analytics', icon: '📊', color: '#fb923c', href: '/dashboard/super-admin/analytics' },
  { label: 'System Settings', icon: '⚙️', color: '#94a3b8', href: '/dashboard/super-admin/settings' },
];

/* ── Status badge ─────────────────────────────────────── */
function Badge({ status }) {
  const map = {
    success: { bg: 'rgba(34,197,94,0.12)', color: '#4ade80', label: 'Success' },
    pending: { bg: 'rgba(245,158,11,0.12)', color: '#fbbf24', label: 'Pending' },
    failed:  { bg: 'rgba(248,113,113,0.12)', color: '#f87171', label: 'Failed' },
  };
  const s = map[status] || map.pending;
  return (
    <span style={{
      fontSize: '0.68rem', fontWeight: 700, padding: '3px 10px',
      borderRadius: 9999, background: s.bg, color: s.color,
    }}>{s.label}</span>
  );
}

/* ── Card animation wrapper ───────────────────────────── */
function AnimCard({ children, delay = 0, style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export default function SuperAdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/dashboards/admin', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const json = await res.json();
        if (json.success) setData(json.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <DashboardShell role="super-admin" pageTitle="Loading..."><div style={{ padding: '2rem', color: '#fff' }}>Loading...</div></DashboardShell>;

  const overview = data?.overview || {};
  const fetchedDonations = data?.recentDonations || [];
  
  // Override KPIs with real data
  const dynamicKpis = [
    { label: 'Total Donations', value: `₹${(overview.totalDonations?.amount || 0).toLocaleString()}`, change: 'Real-time', up: true, icon: '💰', color: '#f59e0b', sub: `${overview.totalDonations?.count || 0} donations` },
    { label: 'Trees Planted', value: (overview.totalTrees || 0).toLocaleString(), change: 'Real-time', up: true, icon: '🌳', color: '#22c55e', sub: 'this season' },
    { label: 'Active Campaigns', value: overview.totalCampaigns || 0, change: 'Real-time', up: true, icon: '📣', color: '#3b82f6', sub: 'running now' },
    { label: 'Total Users', value: overview.totalUsers || 0, change: 'Real-time', up: true, icon: '💎', color: '#a78bfa', sub: 'all time' },
  ];

  // Dynamic tree stats
  const dynamicTreeStats = [
    { label: 'Healthy', count: overview.treesByStatus?.healthy || 0, pct: Math.round(((overview.treesByStatus?.healthy || 0)/(overview.totalTrees || 1))*100), color: '#22c55e' },
    { label: 'Growing', count: overview.treesByStatus?.growing || 0, pct: Math.round(((overview.treesByStatus?.growing || 0)/(overview.totalTrees || 1))*100), color: '#4ade80' },
    { label: 'Planted', count: overview.treesByStatus?.planted || 0, pct: Math.round(((overview.treesByStatus?.planted || 0)/(overview.totalTrees || 1))*100), color: '#84cc16' },
    { label: 'Needs Water', count: overview.treesByStatus?.needs_water || 0, pct: Math.round(((overview.treesByStatus?.needs_water || 0)/(overview.totalTrees || 1))*100), color: '#f59e0b' },
  ].filter(t => t.count > 0);

  // Users overview
  const userRoles = overview.usersByRole || {};

  return (
    <DashboardShell
      role="super-admin"
      pageTitle="Overview Dashboard"
      breadcrumbs={['Dashboard', 'Super Admin', 'Overview']}
    >
      {/* ── Welcome Banner ───────────────────────────────── */}
      <AnimCard delay={0}>
        <div style={{
          padding: 'clamp(1.25rem, 3vw, 1.75rem) clamp(1.25rem, 3vw, 2rem)',
          borderRadius: 20, marginBottom: 'clamp(1.25rem, 3vw, 1.75rem)',
          background: 'linear-gradient(135deg, rgba(22,101,52,0.25) 0%, rgba(245,158,11,0.08) 100%)',
          border: '1px solid rgba(34,197,94,0.15)',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center',
          justifyContent: 'space-between', gap: '1rem',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -40, right: -40, width: 180, height: 180,
            borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', color: '#f59e0b', marginBottom: 6 }}>
              🛠️ SUPER ADMIN
            </div>
            <h1 style={{
              fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              fontWeight: 800, margin: '0 0 6px', color: '#fff', letterSpacing: '-0.01em',
            }}>
              Good evening, Admin! 👋
            </h1>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)' }}>
              Here's what's happening on the platform today.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{
              padding: '10px 18px', borderRadius: 12,
              background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#4ade80', fontFamily: "'Outfit', sans-serif" }}>{(overview.totalTrees || 0).toLocaleString()}</div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', fontWeight: 700 }}>TREES ALL-TIME</div>
            </div>
            <div style={{
              padding: '10px 18px', borderRadius: 12,
              background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fbbf24', fontFamily: "'Outfit', sans-serif" }}>₹{(overview.totalDonations?.amount || 0).toLocaleString()}</div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', fontWeight: 700 }}>TOTAL RAISED</div>
            </div>
          </div>
        </div>
      </AnimCard>

      {/* ── KPI Cards ────────────────────────────────────── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))',
        gap: 'clamp(0.75rem, 2vw, 1rem)',
        marginBottom: 'clamp(1.25rem, 3vw, 1.75rem)',
      }}>
        {dynamicKpis.map((kpi, i) => (
          <AnimCard key={kpi.label} delay={0.05 + i * 0.05}>
            <div style={{
              padding: '1.25rem', borderRadius: 16,
              background: '#071209',
              border: '1px solid rgba(34,197,94,0.10)',
              borderTop: `3px solid ${kpi.color}`,
              transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
              cursor: 'default',
            }}
              onMouseOver={(e) => {
                e.currentTarget.style.boxShadow = `0 12px 36px rgba(0,0,0,0.3)`;
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, fontSize: 16,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: `rgba(${hexToRgb(kpi.color)},0.12)`,
                }}>{kpi.icon}</div>
                <span style={{
                  fontSize: '0.68rem', fontWeight: 700, padding: '3px 8px',
                  borderRadius: 9999,
                  background: kpi.up ? 'rgba(34,197,94,0.12)' : 'rgba(248,113,113,0.12)',
                  color: kpi.up ? '#4ade80' : '#f87171',
                }}>
                  {kpi.up ? '↑' : '↓'} {kpi.change}
                </span>
              </div>
              <div style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 'clamp(1.4rem, 3vw, 1.8rem)',
                fontWeight: 800, color: '#fff', lineHeight: 1, marginBottom: 4,
              }}>{kpi.value}</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 2 }}>{kpi.label}</div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.35)' }}>{kpi.sub}</div>
            </div>
          </AnimCard>
        ))}
      </div>

      {/* ── Row: Chart + Tree Status + Activity ──────────── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
        gap: 'clamp(0.75rem, 2vw, 1rem)',
        marginBottom: 'clamp(1.25rem, 3vw, 1.75rem)',
      }}>

        {/* Monthly Donations Bar Chart */}
        <AnimCard delay={0.35} style={{ gridColumn: 'span 1' }}>
          <div style={{ padding: '1.5rem', borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>Monthly Donations</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Last 6 months trend</div>
              </div>
              <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '4px 10px', borderRadius: 9999, background: 'rgba(34,197,94,0.1)', color: '#4ade80' }}>
                ↑ 38% growth
              </span>
            </div>
            {/* Bar chart */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 120 }}>
              {monthlyData.map((d, i) => (
                <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <motion.div
                    initial={{ height: 0 }} animate={{ height: `${d.val}%` }}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      width: '100%', borderRadius: '6px 6px 0 0',
                      background: i === monthlyData.length - 1
                        ? 'linear-gradient(180deg,#22c55e,#15803d)'
                        : 'rgba(34,197,94,0.25)',
                      boxShadow: i === monthlyData.length - 1 ? '0 0 12px rgba(34,197,94,0.35)' : 'none',
                      cursor: 'pointer', transition: 'background 0.2s',
                    }}
                    onMouseOver={(e) => { if (i !== monthlyData.length - 1) e.currentTarget.style.background = 'rgba(34,197,94,0.45)'; }}
                    onMouseOut={(e) => { if (i !== monthlyData.length - 1) e.currentTarget.style.background = 'rgba(34,197,94,0.25)'; }}
                  />
                  <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{d.month}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimCard>

        {/* Tree Status Donut */}
        <AnimCard delay={0.4}>
          <div style={{ padding: '1.5rem', borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', height: '100%' }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff', marginBottom: 4 }}>Tree Status</div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginBottom: '1.25rem' }}>Distribution across {overview.totalTrees || 0} trees</div>

            {/* Progress bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {dynamicTreeStats.length === 0 && <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>No trees planted yet.</div>}
              {dynamicTreeStats.map((ts, i) => (
                <div key={ts.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: ts.color, flexShrink: 0 }} />
                      <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>{ts.label}</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>{ts.count.toLocaleString()}</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }} animate={{ width: `${ts.pct}%` }}
                      transition={{ duration: 0.7, delay: 0.45 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      style={{ height: '100%', borderRadius: 3, background: ts.color, boxShadow: `0 0 8px ${ts.color}55` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimCard>

        {/* Live Activity Feed */}
        <AnimCard delay={0.45}>
          <div style={{ padding: '1.5rem', borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>Live Activity</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Platform events stream</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px rgba(34,197,94,0.8)', animation: 'pulse-dot 1.5s infinite' }} />
                <span style={{ fontSize: '0.65rem', color: '#4ade80', fontWeight: 700 }}>LIVE</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {recentActivity.map((a, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 12, alignItems: 'flex-start',
                  padding: '10px 0',
                  borderBottom: i < recentActivity.length - 1 ? '1px solid rgba(34,197,94,0.05)' : 'none',
                }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                    background: 'rgba(34,197,94,0.07)', border: '1px solid rgba(34,197,94,0.10)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14,
                  }}>{a.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.4 }}>{a.text}</p>
                    <p style={{ margin: '3px 0 0', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimCard>
      </div>

      {/* ── Row: Donations Table + Quick Actions ──────────── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: 'clamp(0.75rem, 2vw, 1rem)',
        marginBottom: 'clamp(1.25rem, 3vw, 1.75rem)',
      }}>

        {/* Recent Donations Table */}
        <AnimCard delay={0.5} style={{ gridColumn: 'span 1' }}>
          <div style={{ padding: '1.5rem', borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.10)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>Recent Donations</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Latest transactions</div>
              </div>
              <button style={{
                padding: '6px 14px', borderRadius: 8, fontSize: '0.72rem', fontWeight: 700,
                color: '#4ade80', background: 'rgba(34,197,94,0.08)',
                border: '1px solid rgba(34,197,94,0.15)', cursor: 'pointer',
              }}>View All →</button>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(34,197,94,0.08)' }}>
                    {['Donor', 'ID', 'Amount', 'Trees', 'Status', 'Time'].map((h) => (
                      <th key={h} style={{ padding: '8px 10px', textAlign: 'left', fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fetchedDonations.length === 0 && <tr><td colSpan="6" style={{ padding: '16px', textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>No recent donations.</td></tr>}
                  {fetchedDonations.map((d, i) => (
                    <tr key={d.id} style={{ borderBottom: '1px solid rgba(34,197,94,0.04)', transition: 'background 0.15s' }}
                      onMouseOver={(e) => e.currentTarget.style.background = 'rgba(34,197,94,0.04)'}
                      onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '10px 10px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{
                            width: 28, height: 28, borderRadius: 7, flexShrink: 0,
                            background: `hsl(${i * 60},55%,30%)`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.62rem', fontWeight: 700, color: '#fff',
                          }}>{d.donor?.name?.charAt(0) || 'D'}</div>
                          <span style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 500, whiteSpace: 'nowrap' }}>{d.donor?.name || 'Anonymous Donor'}</span>
                        </div>
                      </td>
                      <td style={{ padding: '10px 10px', color: 'rgba(255,255,255,0.35)', whiteSpace: 'nowrap', fontSize: '0.6rem' }}>{d.id.slice(0,8)}...</td>
                      <td style={{ padding: '10px 10px', fontWeight: 700, color: '#fbbf24', whiteSpace: 'nowrap' }}>₹{d.amount.toLocaleString()}</td>
                      <td style={{ padding: '10px 10px', color: '#4ade80', fontWeight: 600 }}>🌳 {d.treeCount}</td>
                      <td style={{ padding: '10px 10px' }}><Badge status={d.status} /></td>
                      <td style={{ padding: '10px 10px', color: 'rgba(255,255,255,0.3)', whiteSpace: 'nowrap', fontSize: '0.72rem' }}>{new Date(d.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AnimCard>

        {/* Quick Actions */}
        <AnimCard delay={0.55}>
          <div style={{ padding: '1.5rem', borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.10)' }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff', marginBottom: 4 }}>Quick Actions</div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginBottom: '1.25rem' }}>Common admin operations</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {quickActions.map((action) => (
                <a key={action.label} href={action.href} style={{ textDecoration: 'none' }}>
                  <div style={{
                    padding: '14px', borderRadius: 12, cursor: 'pointer',
                    background: `rgba(${hexToRgb(action.color)},0.07)`,
                    border: `1px solid rgba(${hexToRgb(action.color)},0.15)`,
                    display: 'flex', alignItems: 'center', gap: 10,
                    transition: 'background 0.2s, transform 0.2s, border-color 0.2s',
                  }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = `rgba(${hexToRgb(action.color)},0.14)`;
                      e.currentTarget.style.borderColor = `rgba(${hexToRgb(action.color)},0.35)`;
                      e.currentTarget.style.transform = 'scale(1.02)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = `rgba(${hexToRgb(action.color)},0.07)`;
                      e.currentTarget.style.borderColor = `rgba(${hexToRgb(action.color)},0.15)`;
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    <span style={{ fontSize: 20 }}>{action.icon}</span>
                    <span style={{ fontSize: '0.78rem', fontWeight: 600, color: action.color }}>{action.label}</span>
                  </div>
                </a>
              ))}
            </div>

            {/* System health mini section */}
            <div style={{ marginTop: '1.25rem', padding: '1rem', borderRadius: 12, background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.08)' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.12em', marginBottom: 10 }}>SYSTEM HEALTH</div>
              {[
                { label: 'API Server', status: 'Online', ok: true },
                { label: 'Database', status: 'Online', ok: true },
                { label: 'Storage', status: '73% used', ok: true },
                { label: 'Email Service', status: 'Degraded', ok: false },
              ].map((s) => (
                <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: '1px solid rgba(34,197,94,0.04)' }}>
                  <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>{s.label}</span>
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: s.ok ? '#4ade80' : '#f59e0b' }}>● {s.status}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimCard>
      </div>

      {/* ── Users Overview strip ──────────────────────────── */}
      <AnimCard delay={0.6}>
        <div style={{ padding: '1.5rem', borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.10)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>Platform Users</div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Role distribution overview</div>
            </div>
            <a href="/dashboard/super-admin/users" style={{
              textDecoration: 'none', padding: '6px 14px', borderRadius: 8, fontSize: '0.72rem',
              fontWeight: 700, color: '#4ade80', background: 'rgba(34,197,94,0.08)',
              border: '1px solid rgba(34,197,94,0.15)',
            }}>Manage Users →</a>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))',
            gap: 12,
          }}>
            {[
              { role: 'Super Admin', count: userRoles['super_admin'] || 0,   icon: '🛠️', color: '#f59e0b', badge: 'Full Control' },
              { role: 'Staff',       count: userRoles['staff'] || 0,  icon: '🧑‍💼', color: '#3b82f6', badge: 'Operations' },
              { role: 'Volunteers',  count: userRoles['volunteer'] || 0, icon: '👷', color: '#22c55e', badge: 'On Field' },
              { role: 'Donors',      count: userRoles['donor'] || 0,icon: '💰', color: '#a78bfa', badge: 'Active' },
            ].map((u) => (
              <div key={u.role} style={{
                padding: '1rem 1.25rem', borderRadius: 12,
                background: `rgba(${hexToRgb(u.color)},0.06)`,
                border: `1px solid rgba(${hexToRgb(u.color)},0.15)`,
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <span style={{ fontSize: 24 }}>{u.icon}</span>
                <div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.3rem', color: u.color, lineHeight: 1 }}>
                    {u.count.toLocaleString()}
                  </div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>{u.role}</div>
                  <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)', marginTop: 1 }}>{u.badge}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimCard>
    </DashboardShell>
  );
}

function hexToRgb(hex) {
  if (!hex || !hex.startsWith('#')) return '34,197,94';
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}
