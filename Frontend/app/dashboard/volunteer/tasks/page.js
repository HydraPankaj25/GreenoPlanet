'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

const tasks = [
  { id: 'TSK-0041', title: 'Plant 5 Neem Trees',        location: 'Jaipur – Sector 12',  campaign: 'Rajasthan Green Drive',  dueDate: '26 Apr 2024', priority: 'high',   status: 'in_progress', icon: '🌿', trees: 5,  notes: 'Use sandy soil mix. Water daily for 2 weeks.' },
  { id: 'TSK-0039', title: 'Water & measure saplings',   location: 'Jaipur – Forest Park', campaign: 'Rajasthan Green Drive',  dueDate: '27 Apr 2024', priority: 'medium', status: 'pending',     icon: '💧', trees: 10, notes: 'Record height in cm. Upload photos after.' },
  { id: 'TSK-0035', title: 'Upload growth photos',       location: 'Alwar, RJ',            campaign: 'Aravalli Restoration',   dueDate: '25 Apr 2024', priority: 'low',    status: 'pending',     icon: '📸', trees: 3,  notes: 'Minimum 3 photos per tree from different angles.' },
  { id: 'TSK-0031', title: 'Plant 8 Banyan Trees',       location: 'Bikaner, RJ',           campaign: 'Desert Greening',        dueDate: '20 Apr 2024', priority: 'high',   status: 'completed',   icon: '🌳', trees: 8,  notes: 'Completed successfully. All 8 trees planted.' },
  { id: 'TSK-0027', title: 'Soil preparation',            location: 'Ajmer, RJ',             campaign: 'Desert Greening',        dueDate: '18 Apr 2024', priority: 'medium', status: 'completed',   icon: '⛏️', trees: 0,  notes: 'Ground tilled and fertilized.' },
  { id: 'TSK-0020', title: 'Plant 6 Peepal Trees',       location: 'Kota, RJ',              campaign: 'River Bank Plantation',  dueDate: '10 Apr 2024', priority: 'high',   status: 'completed',   icon: '🍃', trees: 6,  notes: 'All trees planted near river bank.' },
];

const priorityCfg = {
  high:   { label: 'High',   color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
  medium: { label: 'Medium', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  low:    { label: 'Low',    color: '#4ade80', bg: 'rgba(74,222,128,0.12)' },
};
const statusCfg = {
  in_progress: { label: 'In Progress', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' },
  pending:     { label: 'Pending',     color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  completed:   { label: 'Done ✓',     color: '#4ade80', bg: 'rgba(74,222,128,0.12)' },
};

export default function VolunteerTasksPage() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);
  const shown = filter === 'all' ? tasks : tasks.filter(t => t.status === filter || (filter === 'active' && t.status !== 'completed'));

  return (
    <DashboardShell role="volunteer" pageTitle="My Tasks" breadcrumbs={['Dashboard', 'Volunteer', 'My Tasks']}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.2rem,3vw,1.6rem)', color: '#fff', margin: 0 }}>📋 My Tasks</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)' }}>All tasks assigned to you across campaigns</p>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {[['all','All'], ['active','Active'], ['completed','Done']].map(([k, lbl]) => (
              <button key={k} onClick={() => setFilter(k)} style={{
                fontSize: '0.75rem', fontWeight: 700, padding: '6px 14px', borderRadius: 9, cursor: 'pointer',
                background: filter === k ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.04)',
                color: filter === k ? '#4ade80' : 'rgba(255,255,255,0.5)',
                border: filter === k ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(255,255,255,0.08)', transition: 'all 0.2s',
              }}>{lbl}</button>
            ))}
          </div>
        </div>

        {/* Task Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {shown.map((task, i) => {
            const sc = statusCfg[task.status];
            const pc = priorityCfg[task.priority];
            const isOpen = expanded === task.id;
            return (
              <motion.div key={task.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <div style={{ borderRadius: 14, background: '#071209', border: `1px solid ${isOpen ? 'rgba(34,197,94,0.25)' : 'rgba(34,197,94,0.08)'}`, overflow: 'hidden', transition: 'border-color 0.2s' }}>
                  {/* Row */}
                  <div onClick={() => setExpanded(isOpen ? null : task.id)} style={{ padding: '14px 18px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{task.icon}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem', marginBottom: 3 }}>{task.title}</div>
                      <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)' }}>📍 {task.location} &nbsp;·&nbsp; 📣 {task.campaign} &nbsp;·&nbsp; Due {task.dueDate}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0 }}>
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '3px 9px', borderRadius: 9999, background: sc.bg, color: sc.color }}>{sc.label}</span>
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '3px 9px', borderRadius: 9999, background: pc.bg, color: pc.color }}>{pc.label}</span>
                      <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14, transition: 'transform 0.2s', transform: isOpen ? 'rotate(90deg)' : 'none' }}>›</span>
                    </div>
                  </div>
                  {/* Expanded */}
                  {isOpen && (
                    <div style={{ padding: '0 18px 16px', borderTop: '1px solid rgba(34,197,94,0.06)' }}>
                      <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                        <div style={{ flex: 1, minWidth: 200, padding: '12px 16px', borderRadius: 10, background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.1)' }}>
                          <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#4ade80', marginBottom: 6, letterSpacing: '0.1em' }}>TASK NOTES</div>
                          <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>{task.notes}</p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 160 }}>
                          {task.trees > 0 && <div style={{ padding: '10px 14px', borderRadius: 10, background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.1)', textAlign: 'center' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#4ade80' }}>{task.trees}</div>
                            <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)' }}>Trees to plant</div>
                          </div>}
                          {task.status !== 'completed' && (
                            <button style={{ padding: '9px 16px', borderRadius: 10, fontWeight: 700, fontSize: '0.8rem', background: 'linear-gradient(135deg,#22c55e,#4ade80)', color: '#000', border: 'none', cursor: 'pointer' }}>
                              ✅ Mark Complete
                            </button>
                          )}
                        </div>
                      </div>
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
