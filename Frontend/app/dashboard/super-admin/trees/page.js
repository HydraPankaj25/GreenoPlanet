'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

const trees = [
  { id: 'TRE-0921', name: 'Neem Tree',   species: 'Azadirachta indica',  status: 'healthy',     location: 'Jaipur, Rajasthan',  volunteer: 'Aarav Kumar',  donor: 'Priya Sharma',  planted: '10 Jan 2024', height: '142 cm' },
  { id: 'TRE-0920', name: 'Peepal Tree', species: 'Ficus religiosa',     status: 'growing',     location: 'Lucknow, UP',         volunteer: 'Sanjay Rawat', donor: 'Rahul Mehta',   planted: '12 Jan 2024', height: '89 cm' },
  { id: 'TRE-0919', name: 'Mango Tree',  species: 'Mangifera indica',    status: 'needs_water', location: 'Pune, Maharashtra',   volunteer: 'Vikram Patel', donor: 'Ananya Singh',  planted: '15 Jan 2024', height: '54 cm' },
  { id: 'TRE-0918', name: 'Banyan Tree', species: 'Ficus benghalensis',  status: 'planted',     location: 'Bhopal, MP',          volunteer: 'Aarav Kumar',  donor: 'Kavita Rao',    planted: '20 Jan 2024', height: '32 cm' },
  { id: 'TRE-0917', name: 'Gulmohar',   species: 'Delonix regia',       status: 'healthy',     location: 'Hyderabad, TS',       volunteer: 'Sanjay Rawat', donor: 'Priya Sharma',  planted: '22 Jan 2024', height: '176 cm' },
  { id: 'TRE-0916', name: 'Teak Tree',   species: 'Tectona grandis',    status: 'growing',     location: 'Nagpur, Maharashtra', volunteer: 'Aarav Kumar',  donor: 'Rahul Mehta',   planted: '25 Jan 2024', height: '97 cm' },
  { id: 'TRE-0915', name: 'Jamun Tree',  species: 'Syzygium cumini',    status: 'needs_water', location: 'Agra, UP',            volunteer: 'Vikram Patel', donor: 'Ananya Singh',  planted: '28 Jan 2024', height: '61 cm' },
];

const statusConfig = {
  healthy:     { label: '✅ Healthy',     color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
  growing:     { label: '🌿 Growing',     color: '#84cc16', bg: 'rgba(132,204,22,0.12)' },
  planted:     { label: '🌱 Planted',     color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  needs_water: { label: '💧 Needs Water', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
};

function StatusBadge({ status }) {
  const s = statusConfig[status] || { label: status, color: '#fff', bg: 'rgba(255,255,255,0.1)' };
  return (
    <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '4px 10px', borderRadius: 9999, background: s.bg, color: s.color, whiteSpace: 'nowrap' }}>
      {s.label}
    </span>
  );
}

export default function TreesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = trees.filter((t) => {
    const q = search.toLowerCase();
    const matchQ = t.name.toLowerCase().includes(q) || t.id.toLowerCase().includes(q) || t.location.toLowerCase().includes(q);
    const matchS = statusFilter === 'all' || t.status === statusFilter;
    return matchQ && matchS;
  });

  const counts = {
    total:       trees.length,
    healthy:     trees.filter((t) => t.status === 'healthy').length,
    growing:     trees.filter((t) => t.status === 'growing').length,
    needs_water: trees.filter((t) => t.status === 'needs_water').length,
  };

  return (
    <DashboardShell
      role="super-admin"
      pageTitle="Tree Management"
      breadcrumbs={['Dashboard', 'Super Admin', 'Trees']}
    >
      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,180px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { l: 'Total Trees', v: 3812,         color: '#fff',    icon: '🌳' },
          { l: 'Healthy',     v: counts.healthy, color: '#4ade80', icon: '✅' },
          { l: 'Growing',     v: counts.growing, color: '#84cc16', icon: '🌿' },
          { l: 'Needs Water', v: counts.needs_water, color: '#f59e0b', icon: '💧' },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <div style={{ padding: '1.1rem 1.25rem', borderRadius: 14, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.5rem', color: s.color, lineHeight: 1 }}>{s.v.toLocaleString()}</div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600, marginTop: 2 }}>{s.l}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Table card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' }}>
          {/* Toolbar */}
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 10, background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.10)', minWidth: 200 }}>
                <span style={{ opacity: 0.4, fontSize: 13 }}>🔍</span>
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search trees..."
                  style={{ background: 'none', border: 'none', outline: 'none', color: '#fff', fontSize: '0.82rem', width: '100%' }} />
              </div>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                style={{ padding: '8px 14px', borderRadius: 10, fontSize: '0.82rem', background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.10)', color: '#fff', outline: 'none', cursor: 'pointer' }}>
                <option value="all" style={{ background: '#071209' }}>All Status</option>
                <option value="healthy" style={{ background: '#071209' }}>Healthy</option>
                <option value="growing" style={{ background: '#071209' }}>Growing</option>
                <option value="planted" style={{ background: '#071209' }}>Planted</option>
                <option value="needs_water" style={{ background: '#071209' }}>Needs Water</option>
              </select>
            </div>
            <button style={{
              padding: '8px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.82rem', color: '#000',
              border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#22c55e,#4ade80)',
              boxShadow: '0 4px 14px rgba(34,197,94,0.25)',
            }}>+ Add Tree</button>
          </div>

          {/* Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(34,197,94,0.08)', background: 'rgba(34,197,94,0.02)' }}>
                  {['Tree ID', 'Name / Species', 'Status', 'Location', 'Volunteer', 'Donor', 'Height', 'Planted', 'Actions'].map((h) => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id}
                    style={{ borderBottom: '1px solid rgba(34,197,94,0.04)', transition: 'background 0.15s' }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(34,197,94,0.03)'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '14px 16px', fontFamily: 'monospace', fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>{t.id}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontWeight: 600, color: '#fff' }}>{t.name}</div>
                      <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 1, fontStyle: 'italic' }}>{t.species}</div>
                    </td>
                    <td style={{ padding: '14px 16px' }}><StatusBadge status={t.status} /></td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.6)', whiteSpace: 'nowrap' }}>📍 {t.location}</td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap' }}>👷 {t.volunteer}</td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap' }}>💰 {t.donor}</td>
                    <td style={{ padding: '14px 16px', color: '#4ade80', fontWeight: 700 }}>{t.height}</td>
                    <td style={{ padding: '14px 16px', color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem', whiteSpace: 'nowrap' }}>{t.planted}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {[['👁️', 'View', 'rgba(34,197,94,0.12)', '#22c55e'],
                          ['✏️', 'Edit', 'rgba(59,130,246,0.12)', '#3b82f6'],
                          ['🗑️', 'Delete', 'rgba(248,113,113,0.12)', '#f87171']].map(([icon, label, bg]) => (
                          <button key={label} title={label} style={{
                            width: 30, height: 30, borderRadius: 7, border: '1px solid rgba(34,197,94,0.1)',
                            background: bg, cursor: 'pointer', fontSize: 12,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transition: 'transform 0.15s',
                          }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.12)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                          >{icon}</button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ padding: '0.875rem 1.5rem', borderTop: '1px solid rgba(34,197,94,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)' }}>Showing {filtered.length} of {trees.length} records</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {[1, 2, 3, '...', 38].map((p, i) => (
                <button key={i} style={{
                  minWidth: 32, height: 32, borderRadius: 8, border: '1px solid rgba(34,197,94,0.15)',
                  background: p === 1 ? 'rgba(34,197,94,0.15)' : 'rgba(34,197,94,0.04)',
                  color: p === 1 ? '#4ade80' : 'rgba(255,255,255,0.45)',
                  fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer', padding: '0 6px',
                }}>{p}</button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </DashboardShell>
  );
}
