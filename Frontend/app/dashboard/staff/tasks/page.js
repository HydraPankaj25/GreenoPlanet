'use client';
import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

const tasks = [
  { id: 'TSK-0045', title: 'Plant 10 Peepal Trees',    campaign: 'Rajasthan Green Drive', location: 'Jaipur', due: '28 Apr 2024', priority: 'high',   assigned: null,          status: 'unassigned', trees: 10 },
  { id: 'TSK-0044', title: 'Irrigation setup',          campaign: 'Desert Greening',       location: 'Barmer', due: '29 Apr 2024', priority: 'high',   assigned: null,          status: 'unassigned', trees: 0  },
  { id: 'TSK-0043', title: 'Photograph saplings',       campaign: 'Aravalli Restoration',  location: 'Alwar',  due: '30 Apr 2024', priority: 'medium', assigned: 'Anita Kumari',status: 'in_progress', trees: 8 },
  { id: 'TSK-0042', title: 'Soil sampling – Kota site', campaign: 'Desert Greening',       location: 'Kota',   due: '01 May 2024', priority: 'low',    assigned: 'Deepak Meena',status: 'pending',    trees: 0  },
  { id: 'TSK-0041', title: 'Plant 5 Neem Trees',        campaign: 'Rajasthan Green Drive', location: 'Jaipur', due: '26 Apr 2024', priority: 'high',   assigned: 'Aarav Kumar', status: 'in_progress', trees: 5 },
  { id: 'TSK-0040', title: 'Plant 8 Banyan Trees',      campaign: 'Desert Greening',       location: 'Bikaner',due: '20 Apr 2024', priority: 'high',   assigned: 'Sanjay Rawat',status: 'completed',  trees: 8  },
];

const priorityCfg = {
  high:   { label: 'High',   color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
  medium: { label: 'Medium', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  low:    { label: 'Low',    color: '#4ade80', bg: 'rgba(74,222,128,0.12)' },
};
const statusCfg = {
  unassigned:  { label: 'Unassigned',  color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
  in_progress: { label: 'In Progress', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)'  },
  pending:     { label: 'Pending',     color: '#fbbf24', bg: 'rgba(251,191,36,0.12)'  },
  completed:   { label: 'Done ✓',     color: '#4ade80', bg: 'rgba(74,222,128,0.12)'  },
};

export default function StaffTasksPage() {
  const [filter, setFilter] = useState('all');
  const shown = filter === 'all' ? tasks : tasks.filter(t => t.status === filter || (filter === 'unassigned' && !t.assigned));

  return (
    <DashboardShell role="staff" pageTitle="Task Management" breadcrumbs={['Dashboard', 'Staff', 'Tasks']}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.2rem,3vw,1.5rem)', color: '#fff', margin: '0 0 4px' }}>📋 Task Management</h2>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>{tasks.filter(t => !t.assigned).length} unassigned · {tasks.length} total</p>
          </div>
          <button style={{ padding: '9px 18px', borderRadius: 11, fontWeight: 700, fontSize: '0.82rem', background: 'linear-gradient(135deg,#f59e0b,#fbbf24)', color: '#000', border: 'none', cursor: 'pointer' }}>
            + Create Task
          </button>
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          {[['all','All'], ['unassigned','Unassigned ⚠️'], ['in_progress','In Progress'], ['pending','Pending'], ['completed','Done']].map(([k, lbl]) => (
            <button key={k} onClick={() => setFilter(k)} style={{
              fontSize: '0.73rem', fontWeight: 700, padding: '6px 13px', borderRadius: 9, cursor: 'pointer',
              background: filter === k ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.04)',
              color: filter === k ? '#fbbf24' : 'rgba(255,255,255,0.5)',
              border: filter === k ? '1px solid rgba(245,158,11,0.3)' : '1px solid rgba(255,255,255,0.08)', transition: 'all 0.2s',
            }}>{lbl}</button>
          ))}
        </div>

        {/* Task list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {shown.map((task, i) => {
            const sc = statusCfg[task.status];
            const pc = priorityCfg[task.priority];
            return (
              <motion.div key={task.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <div style={{ borderRadius: 14, background: '#071209', border: `1px solid ${!task.assigned ? 'rgba(248,113,113,0.2)' : 'rgba(34,197,94,0.10)'}`, padding: '14px 18px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: 200 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem' }}>{task.title}</span>
                        <span style={{ fontSize: '0.6rem', fontWeight: 700, padding: '2px 8px', borderRadius: 9999, background: sc.bg, color: sc.color }}>{sc.label}</span>
                        <span style={{ fontSize: '0.6rem', fontWeight: 700, padding: '2px 8px', borderRadius: 9999, background: pc.bg, color: pc.color }}>{pc.label}</span>
                      </div>
                      <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>
                        📍 {task.location} &nbsp;·&nbsp; 📣 {task.campaign} &nbsp;·&nbsp; Due {task.due}
                        {task.trees > 0 && <span> &nbsp;·&nbsp; 🌳 {task.trees} trees</span>}
                      </div>
                      <div>
                        {task.assigned
                          ? <span style={{ fontSize: '0.68rem', fontWeight: 600, color: '#4ade80', background: 'rgba(74,222,128,0.1)', padding: '3px 10px', borderRadius: 9999 }}>👷 {task.assigned}</span>
                          : <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#f87171', background: 'rgba(248,113,113,0.1)', padding: '3px 10px', borderRadius: 9999 }}>⚠️ Needs assignment</span>}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <button style={{ padding: '7px 14px', borderRadius: 9, fontWeight: 700, fontSize: '0.75rem', background: 'rgba(59,130,246,0.1)', color: '#60a5fa', border: '1px solid rgba(59,130,246,0.2)', cursor: 'pointer' }}>
                        {task.assigned ? '↔ Reassign' : '+ Assign'}
                      </button>
                      <button style={{ padding: '7px 14px', borderRadius: 9, fontWeight: 700, fontSize: '0.75rem', background: 'rgba(34,197,94,0.08)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.15)', cursor: 'pointer' }}>
                        ✏️ Edit
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </DashboardShell>
  );
}
