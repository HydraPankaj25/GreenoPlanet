'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';

/* ── Mock Data ─────────────────────────────────────────────── */
const staffMember = { name: 'Meera Sharma', region: 'Rajasthan Zone', volunteers: 24, campaigns: 5 };

const volunteers = [
  { id: 'VOL-001', name: 'Aarav Kumar',   tasks: 5, done: 4, trees: 22, status: 'active',   rating: 4.8, region: 'Jaipur',     photo: '👷' },
  { id: 'VOL-002', name: 'Sanjay Rawat',  tasks: 4, done: 3, trees: 18, status: 'active',   rating: 4.5, region: 'Bikaner',    photo: '👷' },
  { id: 'VOL-003', name: 'Vikram Patel',  tasks: 3, done: 1, trees: 9,  status: 'inactive', rating: 3.9, region: 'Ajmer',      photo: '👷' },
  { id: 'VOL-004', name: 'Priya Singh',   tasks: 6, done: 6, trees: 31, status: 'active',   rating: 5.0, region: 'Jaipur',     photo: '👩‍🌾' },
  { id: 'VOL-005', name: 'Deepak Meena',  tasks: 2, done: 0, trees: 5,  status: 'on_leave', rating: 4.1, region: 'Kota',       photo: '👷' },
  { id: 'VOL-006', name: 'Anita Kumari',  tasks: 4, done: 3, trees: 14, status: 'active',   rating: 4.6, region: 'Alwar',      photo: '👩‍🌾' },
];

const openTasks = [
  { id: 'TSK-0045', title: 'Plant 10 Peepal Trees',   campaign: 'Rajasthan Green Drive', location: 'Jaipur', due: '28 Apr 2024', priority: 'high',   assigned: null },
  { id: 'TSK-0044', title: 'Irrigation setup',         campaign: 'Desert Greening',       location: 'Barmer', due: '29 Apr 2024', priority: 'high',   assigned: null },
  { id: 'TSK-0043', title: 'Photograph saplings',      campaign: 'Aravalli Restoration',  location: 'Alwar',  due: '30 Apr 2024', priority: 'medium', assigned: 'Anita Kumari' },
  { id: 'TSK-0042', title: 'Soil sampling – Kota site',campaign: 'Desert Greening',       location: 'Kota',   due: '01 May 2024', priority: 'low',    assigned: 'Deepak Meena' },
];

const campaigns = [
  { name: 'Rajasthan Green Drive',  target: 500, done: 342, volunteers: 10, status: 'active',   color: '#22c55e' },
  { name: 'Desert Greening',        target: 300, done: 270, volunteers: 8,  status: 'active',   color: '#f59e0b' },
  { name: 'Aravalli Restoration',   target: 200, done: 64,  volunteers: 6,  status: 'active',   color: '#3b82f6' },
  { name: 'River Bank Plantation',  target: 150, done: 150, volunteers: 4,  status: 'completed',color: '#a78bfa' },
];

const alerts = [
  { icon: '⚠️', text: 'Vikram Patel has 2 overdue tasks',          time: '1h ago',  color: '#f87171', type: 'warning' },
  { icon: '🌧️', text: 'Heavy rain forecast in Barmer — reschedule?', time: '3h ago',  color: '#60a5fa', type: 'info'    },
  { icon: '✅', text: 'Priya Singh completed all 6 tasks this week', time: '5h ago',  color: '#4ade80', type: 'success'  },
  { icon: '📋', text: '2 tasks are unassigned — assign volunteers',  time: '6h ago',  color: '#fbbf24', type: 'warning' },
  { icon: '🌱', text: '31 new trees logged across Jaipur today',     time: '1d ago',  color: '#22c55e', type: 'success'  },
];

/* ── Helpers ───────────────────────────────────────────────── */
const volStatusCfg = {
  active:   { label: 'Active',   color: '#4ade80', bg: 'rgba(74,222,128,0.12)' },
  inactive: { label: 'Inactive', color: '#9ca3af', bg: 'rgba(156,163,175,0.12)' },
  on_leave: { label: 'On Leave', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
};
const priorityCfg = {
  high:   { label: 'High',   color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
  medium: { label: 'Medium', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  low:    { label: 'Low',    color: '#4ade80', bg: 'rgba(74,222,128,0.12)' },
};

const card    = { borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' };
const cardHead = { padding: '1rem 1.25rem', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' };

/* ── Component ─────────────────────────────────────────────── */
export default function StaffDashboard() {
  const [volFilter, setVolFilter] = useState('all');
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

  if (loading) return <DashboardShell role="staff" pageTitle="Loading..."><div style={{ padding: '2rem', color: '#fff' }}>Loading...</div></DashboardShell>;

  const overview = data?.overview || {};
  const activeVols   = overview.usersByRole?.volunteer || 0;
  const totalTrees   = overview.totalTrees || 0;
  const unassigned   = openTasks.filter(t => !t.assigned).length; // fallback to mock for now
  const shownVols    = volFilter === 'all' ? volunteers : volunteers.filter(v => v.status === volFilter);

  return (
    <DashboardShell role="staff" pageTitle="Staff Dashboard" breadcrumbs={['Dashboard', 'Staff']}>

      {/* ── Welcome Banner ──────────────────────────────── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{
        padding: 'clamp(1.25rem,3vw,2rem)', borderRadius: 18, marginBottom: '1.5rem',
        background: 'linear-gradient(135deg, rgba(59,130,246,0.12) 0%, rgba(34,197,94,0.08) 50%, rgba(245,158,11,0.05) 100%)',
        border: '1px solid rgba(59,130,246,0.22)',
        display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: '50%', background: 'rgba(59,130,246,0.06)', pointerEvents: 'none' }} />
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#60a5fa', letterSpacing: '0.15em', marginBottom: 6 }}>🧑‍💼 STAFF PORTAL</div>
          <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.4rem,4vw,2rem)', color: '#fff', margin: '0 0 6px' }}>
            Good day, {staffMember.name}! 🌿
          </h1>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)' }}>
            Managing <span style={{ color: '#60a5fa', fontWeight: 700 }}>{activeVols} active volunteers</span> across {staffMember.campaigns} campaigns in {staffMember.region}.
          </p>
          {unassigned > 0 && (
            <div style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 9999, background: 'rgba(248,113,113,0.12)', border: '1px solid rgba(248,113,113,0.25)' }}>
              <span style={{ fontSize: 13 }}>⚠️</span>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#f87171' }}>{unassigned} tasks need assignment</span>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link href="/dashboard/staff/volunteers">
            <button style={{ padding: '10px 22px', borderRadius: 12, fontWeight: 700, fontSize: '0.88rem', background: 'linear-gradient(135deg,#3b82f6,#60a5fa)', color: '#fff', border: 'none', cursor: 'pointer', boxShadow: '0 4px 16px rgba(59,130,246,0.3)' }}>
              👷 Manage Volunteers
            </button>
          </Link>
          <Link href="/dashboard/staff/tasks">
            <button style={{ padding: '10px 20px', borderRadius: 12, fontWeight: 600, fontSize: '0.88rem', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer' }}>
              📋 Assign Tasks
            </button>
          </Link>
        </div>
      </motion.div>

      {/* ── KPI Cards ───────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,165px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { l: 'Total Volunteers', v: overview.usersByRole?.volunteer || 0, icon: '👷', color: '#60a5fa' },
          { l: 'Active Now',       v: activeVols,         icon: '✅', color: '#4ade80' },
          { l: 'Trees Planted',    v: totalTrees.toLocaleString(), icon: '🌳', color: '#22c55e' },
          { l: 'Open Tasks',       v: overview.totalTasks || openTasks.length,   icon: '📋', color: '#f59e0b' },
          { l: 'Campaigns',        v: overview.totalCampaigns || campaigns.length,   icon: '📣', color: '#a78bfa' },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <div style={{ padding: '1.1rem 1.25rem', borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', height: '100%', boxSizing: 'border-box', transition: 'border-color 0.2s, transform 0.2s' }}
              onMouseOver={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.3)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'rgba(34,197,94,0.10)'; e.currentTarget.style.transform = 'none'; }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 22 }}>{s.icon}</span>
                <div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.45rem', color: s.color, lineHeight: 1 }}>{s.v}</div>
                  <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600, marginTop: 3 }}>{s.l}</div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Main Grid ───────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,340px),1fr))', gap: '1.25rem' }}>

        {/* Volunteer Management Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} style={{ gridColumn: 'span 1' }}>
          <div style={{ ...card, height: '100%' }}>
            <div style={cardHead}>
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>👷 Volunteers</div>
                <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{volunteers.length} total · {activeVols} active</div>
              </div>
              <div style={{ display: 'flex', gap: 5 }}>
                {[['all','All'], ['active','Active'], ['inactive','Away']].map(([k, lbl]) => (
                  <button key={k} onClick={() => setVolFilter(k)} style={{
                    fontSize: '0.68rem', fontWeight: 700, padding: '3px 9px', borderRadius: 7, cursor: 'pointer',
                    background: volFilter === k ? 'rgba(59,130,246,0.18)' : 'transparent',
                    color: volFilter === k ? '#60a5fa' : 'rgba(255,255,255,0.4)',
                    border: volFilter === k ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent', transition: 'all 0.2s',
                  }}>{lbl}</button>
                ))}
              </div>
            </div>
            {shownVols.map(v => {
              const vc = volStatusCfg[v.status];
              const pct = Math.round((v.done / Math.max(v.tasks, 1)) * 100);
              return (
                <div key={v.id} style={{ padding: '12px 16px', borderBottom: '1px solid rgba(34,197,94,0.04)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {/* Avatar */}
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{v.photo}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
                        <span style={{ fontWeight: 600, color: '#fff', fontSize: '0.83rem' }}>{v.name}</span>
                        <span style={{ fontSize: '0.6rem', fontWeight: 700, padding: '2px 7px', borderRadius: 9999, background: vc.bg, color: vc.color }}>{vc.label}</span>
                      </div>
                      <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.35)', marginBottom: 4 }}>
                        📍 {v.region} · 🌳 {v.trees} trees · ⭐ {v.rating}
                      </div>
                      {/* Task progress bar */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ flex: 1, height: 4, borderRadius: 9999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                          <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, delay: 0.3 }}
                            style={{ height: '100%', borderRadius: 9999, background: pct === 100 ? '#4ade80' : '#60a5fa' }} />
                        </div>
                        <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.4)', flexShrink: 0 }}>{v.done}/{v.tasks}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div style={{ padding: '10px 16px', textAlign: 'center' }}>
              <Link href="/dashboard/staff/volunteers">
                <button style={{ fontSize: '0.75rem', color: '#60a5fa', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Manage all volunteers →</button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Open Tasks */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}>
            <div style={card}>
              <div style={cardHead}>
                <div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>📋 Open Tasks</div>
                  <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{unassigned} unassigned</div>
                </div>
                <Link href="/dashboard/staff/tasks">
                  <button style={{ fontSize: '0.72rem', color: '#f59e0b', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', padding: '4px 11px', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>Assign →</button>
                </Link>
              </div>
              {openTasks.map(task => {
                const pc = priorityCfg[task.priority];
                return (
                  <div key={task.id} style={{ padding: '12px 16px', borderBottom: '1px solid rgba(34,197,94,0.04)', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 3 }}>
                        <span style={{ fontWeight: 600, color: '#fff', fontSize: '0.82rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{task.title}</span>
                        <span style={{ fontSize: '0.6rem', fontWeight: 700, padding: '2px 7px', borderRadius: 9999, background: pc.bg, color: pc.color, flexShrink: 0 }}>{pc.label}</span>
                      </div>
                      <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.35)' }}>📍 {task.location} · 📣 {task.campaign}</div>
                      <div style={{ marginTop: 5, display: 'flex', alignItems: 'center', gap: 6 }}>
                        {task.assigned
                          ? <span style={{ fontSize: '0.62rem', fontWeight: 600, color: '#4ade80', background: 'rgba(74,222,128,0.1)', padding: '1px 7px', borderRadius: 9999 }}>👷 {task.assigned}</span>
                          : <span style={{ fontSize: '0.62rem', fontWeight: 700, color: '#f87171', background: 'rgba(248,113,113,0.1)', padding: '1px 7px', borderRadius: 9999 }}>⚠️ Unassigned</span>}
                        <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)' }}>Due {task.due}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Campaign Progress */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.38 }}>
            <div style={card}>
              <div style={cardHead}>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>📣 Campaign Progress</div>
                <Link href="/dashboard/staff/trees">
                  <button style={{ fontSize: '0.72rem', color: '#4ade80', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Details →</button>
                </Link>
              </div>
              {campaigns.map((c, i) => {
                const pct = Math.round((c.done / c.target) * 100);
                return (
                  <div key={i} style={{ padding: '12px 16px', borderBottom: '1px solid rgba(34,197,94,0.04)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
                      <div>
                        <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.82rem' }}>{c.name}</div>
                        <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>👷 {c.volunteers} volunteers · 🌳 {c.done}/{c.target} trees</div>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: 800, color: c.color }}>{pct}%</div>
                        {c.status === 'completed' && <div style={{ fontSize: '0.58rem', color: '#4ade80', fontWeight: 700 }}>DONE ✓</div>}
                      </div>
                    </div>
                    <div style={{ height: 5, borderRadius: 9999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                      <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: 'easeOut' }}
                        style={{ height: '100%', borderRadius: 9999, background: c.color, boxShadow: `0 0 6px ${c.color}60` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Alerts & Notifications */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.44 }}>
            <div style={card}>
              <div style={cardHead}>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>🔔 Alerts</div>
                <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#f87171', letterSpacing: '0.1em', background: 'rgba(248,113,113,0.1)', padding: '2px 8px', borderRadius: 9999 }}>
                  {alerts.filter(a => a.type === 'warning').length} warnings
                </span>
              </div>
              {alerts.map((a, i) => (
                <div key={i} style={{ padding: '10px 14px', borderBottom: '1px solid rgba(34,197,94,0.04)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <div style={{ width: 30, height: 30, borderRadius: 8, background: `${a.color}14`, border: `1px solid ${a.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>{a.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.4 }}>{a.text}</p>
                    <p style={{ margin: '2px 0 0', fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)' }}>{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </DashboardShell>
  );
}
