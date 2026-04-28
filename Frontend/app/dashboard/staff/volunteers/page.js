'use client';
import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

const volunteers = [
  { id: 'VOL-001', name: 'Aarav Kumar',   tasks: 5, done: 4, trees: 22, status: 'active',   rating: 4.8, region: 'Jaipur',   email: 'aarav@email.com',   phone: '+91 98765 43210', joined: 'Jan 2024', icon: '👷' },
  { id: 'VOL-002', name: 'Sanjay Rawat',  tasks: 4, done: 3, trees: 18, status: 'active',   rating: 4.5, region: 'Bikaner',  email: 'sanjay@email.com',  phone: '+91 87654 32109', joined: 'Feb 2024', icon: '👷' },
  { id: 'VOL-003', name: 'Vikram Patel',  tasks: 3, done: 1, trees: 9,  status: 'inactive', rating: 3.9, region: 'Ajmer',    email: 'vikram@email.com',  phone: '+91 76543 21098', joined: 'Feb 2024', icon: '👷' },
  { id: 'VOL-004', name: 'Priya Singh',   tasks: 6, done: 6, trees: 31, status: 'active',   rating: 5.0, region: 'Jaipur',   email: 'priya@email.com',   phone: '+91 65432 10987', joined: 'Jan 2024', icon: '👩‍🌾' },
  { id: 'VOL-005', name: 'Deepak Meena',  tasks: 2, done: 0, trees: 5,  status: 'on_leave', rating: 4.1, region: 'Kota',     email: 'deepak@email.com',  phone: '+91 54321 09876', joined: 'Mar 2024', icon: '👷' },
  { id: 'VOL-006', name: 'Anita Kumari',  tasks: 4, done: 3, trees: 14, status: 'active',   rating: 4.6, region: 'Alwar',    email: 'anita@email.com',   phone: '+91 43210 98765', joined: 'Jan 2024', icon: '👩‍🌾' },
];

const statusCfg = {
  active:   { label: 'Active',   color: '#4ade80', bg: 'rgba(74,222,128,0.12)' },
  inactive: { label: 'Inactive', color: '#9ca3af', bg: 'rgba(156,163,175,0.12)' },
  on_leave: { label: 'On Leave', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
};

export default function StaffVolunteersPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const shown = volunteers.filter(v => {
    const matchSearch = v.name.toLowerCase().includes(search.toLowerCase()) || v.region.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || v.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <DashboardShell role="staff" pageTitle="Volunteers" breadcrumbs={['Dashboard', 'Staff', 'Volunteers']}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.2rem,3vw,1.5rem)', color: '#fff', margin: '0 0 4px' }}>👷 Manage Volunteers</h2>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>{volunteers.length} total volunteers in your region</p>
          </div>
          <button style={{ padding: '9px 18px', borderRadius: 11, fontWeight: 700, fontSize: '0.82rem', background: 'linear-gradient(135deg,#3b82f6,#60a5fa)', color: '#fff', border: 'none', cursor: 'pointer' }}>
            + Add Volunteer
          </button>
        </div>

        {/* Search + Filters */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <input
            placeholder="🔍  Search by name or region…"
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, minWidth: 200, padding: '10px 14px', borderRadius: 11, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(34,197,94,0.15)', color: '#fff', fontSize: '0.85rem', outline: 'none' }}
          />
          {[['all','All'], ['active','Active'], ['inactive','Inactive'], ['on_leave','On Leave']].map(([k, lbl]) => (
            <button key={k} onClick={() => setFilter(k)} style={{
              fontSize: '0.75rem', fontWeight: 700, padding: '8px 14px', borderRadius: 9, cursor: 'pointer',
              background: filter === k ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.04)',
              color: filter === k ? '#60a5fa' : 'rgba(255,255,255,0.5)',
              border: filter === k ? '1px solid rgba(59,130,246,0.3)' : '1px solid rgba(255,255,255,0.08)', transition: 'all 0.2s',
            }}>{lbl}</button>
          ))}
        </div>

        {/* Volunteer Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,300px),1fr))', gap: '1rem' }}>
          {shown.map((v, i) => {
            const vc = statusCfg[v.status];
            const pct = Math.round((v.done / Math.max(v.tasks, 1)) * 100);
            const isOpen = selected === v.id;
            return (
              <motion.div key={v.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <div onClick={() => setSelected(isOpen ? null : v.id)} style={{ borderRadius: 16, background: '#071209', border: `1px solid ${isOpen ? 'rgba(59,130,246,0.35)' : 'rgba(34,197,94,0.10)'}`, overflow: 'hidden', cursor: 'pointer', transition: 'border-color 0.2s' }}>
                  <div style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{v.icon}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem' }}>{v.name}</span>
                          <span style={{ fontSize: '0.6rem', fontWeight: 700, padding: '2px 8px', borderRadius: 9999, background: vc.bg, color: vc.color }}>{vc.label}</span>
                        </div>
                        <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>📍 {v.region} · ⭐ {v.rating} · 🌳 {v.trees} trees</div>
                      </div>
                    </div>
                    {/* Task progress */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ flex: 1, height: 5, borderRadius: 9999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.7, delay: 0.2 }}
                          style={{ height: '100%', borderRadius: 9999, background: pct === 100 ? '#4ade80' : '#60a5fa' }} />
                      </div>
                      <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', flexShrink: 0 }}>{v.done}/{v.tasks} tasks</span>
                    </div>
                  </div>
                  {isOpen && (
                    <div style={{ borderTop: '1px solid rgba(34,197,94,0.08)', padding: '12px 16px' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
                        {[['📧 Email', v.email], ['📞 Phone', v.phone], ['📅 Joined', v.joined], ['🆔 ID', v.id]].map(([lbl, val]) => (
                          <div key={lbl} style={{ padding: '8px 10px', borderRadius: 9, background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.08)' }}>
                            <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)', marginBottom: 2 }}>{lbl}</div>
                            <div style={{ fontSize: '0.72rem', color: '#fff', fontWeight: 600 }}>{val}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button style={{ flex: 1, padding: '8px', borderRadius: 9, fontWeight: 700, fontSize: '0.75rem', background: 'rgba(59,130,246,0.12)', color: '#60a5fa', border: '1px solid rgba(59,130,246,0.2)', cursor: 'pointer' }}>📋 Assign Task</button>
                        <button style={{ flex: 1, padding: '8px', borderRadius: 9, fontWeight: 700, fontSize: '0.75rem', background: 'rgba(34,197,94,0.08)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.15)', cursor: 'pointer' }}>✉️ Message</button>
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
