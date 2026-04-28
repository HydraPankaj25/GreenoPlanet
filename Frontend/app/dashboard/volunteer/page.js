'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';

const volunteer = { name: 'Aarav Kumar', treesPlanted: 22, hoursLogged: 64, rating: 4.8, level: 3, xp: 720, nextLevelXp: 1000 };

const tasks = [
  { id: 'TSK-0041', title: 'Plant 5 Neem Trees',      location: 'Jaipur – Sector 12', dueDate: '26 Apr 2024', priority: 'high',   status: 'in_progress', icon: '🌿', trees: 5 },
  { id: 'TSK-0039', title: 'Water & measure saplings', location: 'Jaipur – Forest Park', dueDate: '27 Apr 2024', priority: 'medium', status: 'pending',     icon: '💧', trees: 10 },
  { id: 'TSK-0035', title: 'Upload growth photos',     location: 'Alwar, RJ',           dueDate: '25 Apr 2024', priority: 'low',    status: 'pending',     icon: '📸', trees: 3 },
  { id: 'TSK-0031', title: 'Plant 8 Banyan Trees',     location: 'Bikaner, RJ',          dueDate: '20 Apr 2024', priority: 'high',   status: 'completed',   icon: '🌳', trees: 8 },
  { id: 'TSK-0027', title: 'Soil preparation',          location: 'Ajmer, RJ',            dueDate: '18 Apr 2024', priority: 'medium', status: 'completed',   icon: '⛏️', trees: 0 },
];

const myTrees = [
  { id: 'TRE-0921', name: 'Neem Tree',   height: 142, status: 'healthy',     location: 'Jaipur – Sec 12', daysOld: 105, icon: '🌿' },
  { id: 'TRE-0917', name: 'Gulmohar',    height: 176, status: 'healthy',     location: 'Ajmer',            daysOld: 93,  icon: '🌸' },
  { id: 'TRE-0904', name: 'Banyan',      height: 63,  status: 'growing',     location: 'Bikaner',          daysOld: 50,  icon: '🌳' },
  { id: 'TRE-0899', name: 'Peepal Tree', height: 45,  status: 'needs_water', location: 'Alwar',            daysOld: 37,  icon: '🍃' },
  { id: 'TRE-0887', name: 'Mango Tree',  height: 18,  status: 'planted',     location: 'Jaipur – Park',    daysOld: 23,  icon: '🥭' },
];

const campaigns = [
  { name: 'Rajasthan Green Drive',  role: 'Volunteer',      progress: 68, trees: 15, color: '#22c55e' },
  { name: 'Desert Greening',        role: 'Lead Volunteer', progress: 90, trees: 8,  color: '#f59e0b' },
  { name: 'Aravalli Reforestation', role: 'Volunteer',      progress: 32, trees: 3,  color: '#3b82f6' },
];

const activityFeed = [
  { icon: '✅', text: 'Completed "Plant 8 Banyan Trees" task',   time: '2h ago', color: '#22c55e' },
  { icon: '📏', text: 'Updated height for Gulmohar → 176 cm',    time: '1d ago', color: '#a78bfa' },
  { icon: '📸', text: 'Uploaded 3 growth photos for Neem Tree',  time: '2d ago', color: '#3b82f6' },
  { icon: '⭐', text: 'Earned Gold Badge for 20+ trees planted', time: '4d ago', color: '#f59e0b' },
  { icon: '🌱', text: 'Mango Tree successfully planted!',          time: '5d ago', color: '#4ade80' },
];

const priorityCfg = {
  high:   { label: 'High',   color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
  medium: { label: 'Medium', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  low:    { label: 'Low',    color: '#4ade80', bg: 'rgba(74,222,128,0.12)' },
};
const statusCfg = {
  in_progress: { label: 'In Progress', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' },
  pending:     { label: 'Pending',     color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  completed:   { label: 'Done',        color: '#4ade80', bg: 'rgba(74,222,128,0.12)' },
};
const treeSts = {
  healthy:     { label: 'Healthy',      color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
  growing:     { label: 'Growing',      color: '#84cc16', bg: 'rgba(132,204,22,0.12)' },
  planted:     { label: 'Just Planted', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  needs_water: { label: 'Needs Water',  color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
};

const card = { borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' };
const cardHead = { padding: '1rem 1.25rem', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' };

export default function VolunteerDashboard() {
  const [activeTab, setActiveTab] = useState('active');
  const pending   = tasks.filter(t => t.status !== 'completed');
  const completed = tasks.filter(t => t.status === 'completed');
  const shown     = activeTab === 'active' ? pending : completed;
  const xpPercent = Math.round((volunteer.xp / volunteer.nextLevelXp) * 100);

  return (
    <DashboardShell role="volunteer" pageTitle="My Dashboard" breadcrumbs={['Dashboard', 'Volunteer']}>

      {/* Welcome Banner */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{
        padding: 'clamp(1.25rem,3vw,2rem)', borderRadius: 18, marginBottom: '1.5rem',
        background: 'linear-gradient(135deg, rgba(34,197,94,0.12) 0%, rgba(16,185,129,0.06) 50%, rgba(59,130,246,0.06) 100%)',
        border: '1px solid rgba(34,197,94,0.20)',
        display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: 'rgba(34,197,94,0.05)', pointerEvents: 'none' }} />
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#4ade80', letterSpacing: '0.15em', marginBottom: 6 }}>👷 VOLUNTEER PORTAL</div>
          <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.4rem,4vw,2rem)', color: '#fff', margin: '0 0 6px' }}>
            Welcome back, {volunteer.name}! 🌱
          </h1>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)' }}>
            You have <span style={{ color: '#4ade80', fontWeight: 700 }}>{pending.length} active tasks</span> — keep growing a greener planet!
          </p>
          {/* XP Bar */}
          <div style={{ marginTop: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
              <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#f59e0b', letterSpacing: '0.08em' }}>⭐ LVL {volunteer.level}</span>
              <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.35)' }}>{volunteer.xp} / {volunteer.nextLevelXp} XP → Level {volunteer.level + 1}</span>
            </div>
            <div style={{ width: 'clamp(180px,30vw,280px)', height: 6, borderRadius: 9999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${xpPercent}%` }} transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
                style={{ height: '100%', borderRadius: 9999, background: 'linear-gradient(90deg,#f59e0b,#fbbf24)', boxShadow: '0 0 8px rgba(245,158,11,0.5)' }} />
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link href="/dashboard/volunteer/tasks">
            <button style={{ padding: '10px 22px', borderRadius: 12, fontWeight: 700, fontSize: '0.88rem', background: 'linear-gradient(135deg,#22c55e,#4ade80)', color: '#000', border: 'none', cursor: 'pointer', boxShadow: '0 4px 16px rgba(34,197,94,0.3)' }}>📋 My Tasks</button>
          </Link>
          <Link href="/dashboard/volunteer/trees">
            <button style={{ padding: '10px 20px', borderRadius: 12, fontWeight: 600, fontSize: '0.88rem', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer' }}>🌳 My Trees</button>
          </Link>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,160px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { l: 'Trees Planted',   v: volunteer.treesPlanted,       icon: '🌳', color: '#4ade80' },
          { l: 'Tasks Completed', v: completed.length,              icon: '✅', color: '#22c55e' },
          { l: 'Hours Logged',    v: `${volunteer.hoursLogged}h`,  icon: '⏱️', color: '#60a5fa' },
          { l: 'Rating',          v: `${volunteer.rating}★`,       icon: '⭐', color: '#f59e0b' },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <div style={{ padding: '1.1rem 1.25rem', borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', height: '100%', boxSizing: 'border-box', transition: 'border-color 0.2s, transform 0.2s' }}
              onMouseOver={e => { e.currentTarget.style.borderColor = 'rgba(34,197,94,0.25)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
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

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,320px),1fr))', gap: '1.25rem' }}>

        {/* Tasks */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <div style={{ ...card, height: '100%' }}>
            <div style={cardHead}>
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>📋 My Tasks</div>
                <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{pending.length} active · {completed.length} done</div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {[['active','Active'], ['done','Done']].map(([k, lbl]) => (
                  <button key={k} onClick={() => setActiveTab(k)} style={{
                    fontSize: '0.72rem', fontWeight: 700, padding: '4px 12px', borderRadius: 8, cursor: 'pointer',
                    background: activeTab === k ? 'rgba(34,197,94,0.15)' : 'transparent',
                    color: activeTab === k ? '#4ade80' : 'rgba(255,255,255,0.4)',
                    border: activeTab === k ? '1px solid rgba(34,197,94,0.25)' : '1px solid transparent', transition: 'all 0.2s',
                  }}>{lbl}</button>
                ))}
              </div>
            </div>
            {shown.map(task => {
              const sc = statusCfg[task.status];
              const pc = priorityCfg[task.priority];
              return (
                <div key={task.id} style={{ padding: '12px 16px', borderBottom: '1px solid rgba(34,197,94,0.04)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                        <span style={{ fontSize: 14 }}>{task.icon}</span>
                        <span style={{ fontWeight: 600, color: '#fff', fontSize: '0.83rem' }}>{task.title}</span>
                      </div>
                      <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.35)' }}>📍 {task.location}</div>
                      <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)', marginTop: 2 }}>Due: {task.dueDate}</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end', flexShrink: 0 }}>
                      <span style={{ fontSize: '0.6rem', fontWeight: 700, padding: '2px 7px', borderRadius: 9999, background: sc.bg, color: sc.color }}>{sc.label}</span>
                      <span style={{ fontSize: '0.6rem', fontWeight: 700, padding: '2px 7px', borderRadius: 9999, background: pc.bg, color: pc.color }}>{pc.label}</span>
                    </div>
                  </div>
                </div>
              );
            })}
            <div style={{ padding: '10px 16px', textAlign: 'center' }}>
              <Link href="/dashboard/volunteer/tasks">
                <button style={{ fontSize: '0.75rem', color: '#4ade80', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>View all tasks →</button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* My Trees */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}>
            <div style={card}>
              <div style={cardHead}>
                <div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>🌳 Trees I Planted</div>
                  <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Live growth tracking</div>
                </div>
                <Link href="/dashboard/volunteer/trees">
                  <button style={{ fontSize: '0.72rem', color: '#4ade80', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)', padding: '4px 11px', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>View all →</button>
                </Link>
              </div>
              {myTrees.slice(0, 4).map(t => {
                const ts = treeSts[t.status] || treeSts.planted;
                return (
                  <div key={t.id} style={{ padding: '10px 14px', borderBottom: '1px solid rgba(34,197,94,0.04)', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 18, flexShrink: 0 }}>{t.icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.82rem' }}>{t.name}</div>
                      <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)', marginTop: 1 }}>📍 {t.location} · {t.daysOld}d old</div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <span style={{ fontSize: '0.6rem', fontWeight: 700, padding: '2px 7px', borderRadius: 9999, background: ts.bg, color: ts.color }}>{ts.label}</span>
                      <div style={{ fontSize: '0.62rem', color: '#4ade80', fontWeight: 700, marginTop: 3 }}>{t.height} cm</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Campaigns */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.38 }}>
            <div style={card}>
              <div style={cardHead}>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>📣 Active Campaigns</div>
              </div>
              {campaigns.map((c, i) => (
                <div key={i} style={{ padding: '12px 16px', borderBottom: '1px solid rgba(34,197,94,0.04)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.82rem' }}>{c.name}</div>
                      <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>{c.role} · 🌳 {c.trees} trees</div>
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: c.color }}>{c.progress}%</span>
                  </div>
                  <div style={{ height: 5, borderRadius: 9999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${c.progress}%` }} transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: 'easeOut' }}
                      style={{ height: '100%', borderRadius: 9999, background: c.color, boxShadow: `0 0 6px ${c.color}60` }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Activity Feed */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.44 }}>
            <div style={card}>
              <div style={cardHead}>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>⚡ Recent Activity</div>
                <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#4ade80', letterSpacing: '0.1em', background: 'rgba(34,197,94,0.1)', padding: '2px 8px', borderRadius: 9999 }}>● LIVE</span>
              </div>
              {activityFeed.map((a, i) => (
                <div key={i} style={{ padding: '10px 14px', borderBottom: '1px solid rgba(34,197,94,0.04)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <div style={{ width: 30, height: 30, borderRadius: 8, background: `${a.color}14`, border: `1px solid ${a.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, flexShrink: 0 }}>{a.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.4 }}>{a.text}</p>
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
