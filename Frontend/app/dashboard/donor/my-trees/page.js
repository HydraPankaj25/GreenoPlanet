'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import Modal, { BtnGhost } from '@/components/dashboard/Modal';

const myTrees = [
  {
    id: 'TRE-0921', name: 'Neem Tree', species: 'Azadirachta indica', icon: '🌿',
    status: 'healthy', height: 142, co2: 2.98,
    planted: '10 Jan 2024', location: 'Jaipur, Rajasthan', lat: '26.9124', lng: '75.7873',
    volunteer: 'Aarav Kumar', volunteerPhone: '+91 98765 43210',
    lastUpdate: '2 days ago',
    timeline: [
      { month: 'Jan 2024', height: 8,  event: 'Planted 🌱', photo: '🪴' },
      { month: 'Feb 2024', height: 24, event: 'First leaves appeared', photo: '🌿' },
      { month: 'Mar 2024', height: 51, event: 'Growing well', photo: '🍃' },
      { month: 'Apr 2024', height: 142, event: 'Healthy — 142 cm', photo: '🌳' },
    ],
    photos: ['🌱','🪴','🌿','🌳'],
    nextAction: 'Watering scheduled in 3 days',
  },
  {
    id: 'TRE-0917', name: 'Gulmohar', species: 'Delonix regia', icon: '🌸',
    status: 'healthy', height: 176, co2: 3.70,
    planted: '22 Jan 2024', location: 'Hyderabad, Telangana', lat: '17.3850', lng: '78.4867',
    volunteer: 'Sanjay Rawat', volunteerPhone: '+91 98765 11111',
    lastUpdate: '5 days ago',
    timeline: [
      { month: 'Jan 2024', height: 12, event: 'Planted 🌱', photo: '🪴' },
      { month: 'Feb 2024', height: 39, event: 'Rapid early growth', photo: '🌿' },
      { month: 'Mar 2024', height: 98, event: 'First branch fork', photo: '🌳' },
      { month: 'Apr 2024', height: 176, event: 'Blooming healthy', photo: '🌸' },
    ],
    photos: ['🌱','🌿','🌳','🌸'],
    nextAction: 'Fertilizer application next week',
  },
  {
    id: 'TRE-0904', name: 'Banyan Tree', species: 'Ficus benghalensis', icon: '🌳',
    status: 'growing', height: 63, co2: 1.32,
    planted: '05 Mar 2024', location: 'Bhopal, MP', lat: '23.2599', lng: '77.4126',
    volunteer: 'Aarav Kumar', volunteerPhone: '+91 98765 43210',
    lastUpdate: '1 week ago',
    timeline: [
      { month: 'Mar 2024', height: 10, event: 'Planted 🌱', photo: '🪴' },
      { month: 'Apr 2024', height: 63, event: 'Growing steadily', photo: '🌿' },
    ],
    photos: ['🌱','🌿'],
    nextAction: 'Monthly check in 5 days',
  },
  {
    id: 'TRE-0899', name: 'Peepal Tree', species: 'Ficus religiosa', icon: '🍃',
    status: 'needs_water', height: 45, co2: 0.95,
    planted: '18 Mar 2024', location: 'Varanasi, UP', lat: '25.3176', lng: '82.9739',
    volunteer: 'Vikram Patel', volunteerPhone: '+91 98765 55555',
    lastUpdate: '3 days ago',
    timeline: [
      { month: 'Mar 2024', height: 14, event: 'Planted 🌱', photo: '🪴' },
      { month: 'Apr 2024', height: 45, event: '⚠️ Needs water urgently', photo: '🍂' },
    ],
    photos: ['🌱','🍂'],
    nextAction: '⚠️ Urgent — needs watering NOW',
  },
  {
    id: 'TRE-0887', name: 'Mango Tree', species: 'Mangifera indica', icon: '🥭',
    status: 'planted', height: 18, co2: 0.38,
    planted: '01 Apr 2024', location: 'Nashik, Maharashtra', lat: '19.9975', lng: '73.7898',
    volunteer: 'Sanjay Rawat', volunteerPhone: '+91 98765 11111',
    lastUpdate: 'Yesterday',
    timeline: [
      { month: 'Apr 2024', height: 18, event: 'Just planted! 🌱', photo: '🪴' },
    ],
    photos: ['🌱'],
    nextAction: 'First watering in 2 days',
  },
];

const statusCfg = {
  healthy:     { label: '✅ Healthy',      color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
  growing:     { label: '🌿 Growing',      color: '#84cc16', bg: 'rgba(132,204,22,0.12)' },
  planted:     { label: '🌱 Just Planted', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  needs_water: { label: '💧 Needs Water',  color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
};

export default function MyTreesPage() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter]     = useState('all');

  const filtered = myTrees.filter((t) => filter === 'all' || t.status === filter);

  const totalCo2 = myTrees.reduce((a, t) => a + t.co2, 0).toFixed(1);

  return (
    <DashboardShell role="donor" pageTitle="My Trees" breadcrumbs={['Dashboard', 'Donor', 'My Trees']}>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,160px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { l: 'Total Trees',  v: myTrees.length,                                              color: '#4ade80', icon: '🌳' },
          { l: 'Healthy',      v: myTrees.filter((t) => t.status === 'healthy').length,        color: '#22c55e', icon: '✅' },
          { l: 'Need Attention',v: myTrees.filter((t) => t.status === 'needs_water').length,   color: '#f59e0b', icon: '⚠️' },
          { l: 'CO₂ Offset',   v: `${totalCo2} kg`,                                            color: '#34d399', icon: '🌍' },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <div style={{ padding: '1rem 1.25rem', borderRadius: 14, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.4rem', color: s.color, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600, marginTop: 2 }}>{s.l}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 6, marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {[['all','All Trees'],['healthy','Healthy'],['growing','Growing'],['planted','Just Planted'],['needs_water','Needs Water']].map(([v,l]) => {
          const sc = statusCfg[v];
          return (
            <button key={v} onClick={() => setFilter(v)} style={{
              padding: '7px 14px', borderRadius: 9, fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.2s',
              border: '1px solid', borderColor: filter === v ? (sc?.color || 'rgba(34,197,94,0.35)') : 'rgba(34,197,94,0.1)',
              background: filter === v ? (sc ? `${sc.bg}` : 'rgba(34,197,94,0.12)') : 'rgba(34,197,94,0.04)',
              color: filter === v ? (sc?.color || '#4ade80') : 'rgba(255,255,255,0.5)',
            }}>{l}</button>
          );
        })}
      </div>

      {/* Tree Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,300px),1fr))', gap: '1.25rem' }}>
        {filtered.map((tree, i) => {
          const sc = statusCfg[tree.status] || statusCfg.planted;
          return (
            <motion.div
              key={tree.id}
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            >
              <div
                onClick={() => setSelected(tree)}
                style={{
                  borderRadius: 20, background: '#071209', cursor: 'pointer',
                  border: `1px solid ${tree.status === 'needs_water' ? 'rgba(245,158,11,0.25)' : 'rgba(34,197,94,0.10)'}`,
                  overflow: 'hidden', transition: 'transform 0.22s, box-shadow 0.22s',
                }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.4)'; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                {/* Card header */}
                <div style={{
                  padding: '1.5rem',
                  background: `linear-gradient(135deg, ${sc.bg} 0%, rgba(4,13,7,0.6) 100%)`,
                  display: 'flex', alignItems: 'center', gap: 16,
                }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: 18,
                    background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, flexShrink: 0,
                  }}>{tree.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.05rem', color: '#fff', marginBottom: 3 }}>{tree.name}</div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', marginBottom: 6, fontStyle: 'italic' }}>{tree.species}</div>
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '3px 10px', borderRadius: 9999, background: sc.bg, color: sc.color }}>
                      {sc.label}
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div style={{ padding: '1.1rem 1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {[
                    ['📏 Height', `${tree.height} cm`],
                    ['🌍 CO₂', `${tree.co2} kg`],
                    ['📍 Location', tree.location.split(',')[0]],
                    ['🗓️ Planted', tree.planted.replace(' 2024','')],
                  ].map(([k, v]) => (
                    <div key={k} style={{ padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.35)', marginBottom: 2 }}>{k}</div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#fff' }}>{v}</div>
                    </div>
                  ))}
                </div>

                {/* Growth bar */}
                <div style={{ padding: '0 1.5rem 1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'rgba(255,255,255,0.35)', marginBottom: 5 }}>
                    <span>Growth Progress</span><span style={{ color: '#4ade80', fontWeight: 700 }}>{tree.height}cm of ~500cm</span>
                  </div>
                  <div style={{ height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.06)' }}>
                    <motion.div
                      initial={{ width: 0 }} animate={{ width: `${Math.min(100, (tree.height / 500) * 100)}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      style={{ height: '100%', borderRadius: 3, background: sc.color }}
                    />
                  </div>
                </div>

                {/* Footer */}
                <div style={{ padding: '10px 1.5rem', borderTop: '1px solid rgba(34,197,94,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)' }}>👷 {tree.volunteer}</span>
                  <span style={{ fontSize: '0.68rem', color: '#4ade80', fontWeight: 600 }}>👁️ View Details</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <Modal
            open={!!selected}
            onClose={() => setSelected(null)}
            title={`${selected.icon} ${selected.name} — ${selected.id}`}
            size="xl"
            footer={<BtnGhost onClick={() => setSelected(null)}>Close</BtnGhost>}
          >
            {/* Modal content */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: '1.25rem' }}>

              {/* Left: Info */}
              <div>
                {/* Status banner */}
                <div style={{
                  padding: '12px 16px', borderRadius: 12, marginBottom: 16,
                  background: statusCfg[selected.status]?.bg, border: `1px solid ${statusCfg[selected.status]?.color}40`,
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <span style={{ fontSize: 22 }}>{selected.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, color: statusCfg[selected.status]?.color, fontSize: '0.88rem' }}>{statusCfg[selected.status]?.label}</div>
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>Last updated: {selected.lastUpdate}</div>
                  </div>
                </div>

                {/* Details list */}
                {[
                  ['Species', selected.species],
                  ['Location', selected.location],
                  ['GPS', `${selected.lat}°N, ${selected.lng}°E`],
                  ['Planted', selected.planted],
                  ['Current Height', `${selected.height} cm`],
                  ['CO₂ Offset', `${selected.co2} kg/year`],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid rgba(34,197,94,0.06)' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{k}</span>
                    <span style={{ fontSize: '0.8rem', color: '#fff', fontWeight: 500, textAlign: 'right', maxWidth: '60%' }}>{v}</span>
                  </div>
                ))}

                {/* Next action */}
                <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 10, background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)' }}>
                  <span style={{ fontWeight: 700, color: '#60a5fa' }}>Next: </span>{selected.nextAction}
                </div>

                {/* Volunteer */}
                <div style={{ marginTop: 14, padding: '12px 14px', borderRadius: 12, background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.12)' }}>
                  <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', marginBottom: 8 }}>ASSIGNED VOLUNTEER</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 9, background: 'rgba(34,197,94,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800, color: '#fff' }}>
                      {selected.volunteer.split(' ').map((w) => w[0]).join('')}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.85rem' }}>👷 {selected.volunteer}</div>
                      <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)' }}>{selected.volunteerPhone}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Timeline */}
              <div>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', marginBottom: 14 }}>GROWTH TIMELINE</div>
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: 18, top: 0, bottom: 0, width: 2, background: 'rgba(34,197,94,0.15)', borderRadius: 2 }} />
                  {selected.timeline.map((t, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                      style={{ display: 'flex', gap: 14, marginBottom: 18, position: 'relative' }}
                    >
                      <div style={{
                        width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                        background: i === selected.timeline.length - 1 ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.05)',
                        border: `2px solid ${i === selected.timeline.length - 1 ? '#22c55e' : 'rgba(255,255,255,0.1)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 15, zIndex: 1,
                      }}>{t.photo}</div>
                      <div style={{ paddingTop: 6, flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, flexWrap: 'wrap', gap: 4 }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>{t.month}</span>
                          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#4ade80' }}>{t.height} cm</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.4 }}>{t.event}</p>
                        {/* Height bar */}
                        <div style={{ marginTop: 6, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.06)' }}>
                          <div style={{ width: `${(t.height / selected.height) * 100}%`, height: '100%', borderRadius: 2, background: '#4ade80', transition: 'width 0.5s' }} />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Photo gallery */}
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', marginBottom: 10, marginTop: 6 }}>GROWTH PHOTOS</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6 }}>
                  {selected.photos.map((p, i) => (
                    <div key={i} style={{
                      aspectRatio: '1', borderRadius: 10, background: 'rgba(34,197,94,0.06)',
                      border: '1px solid rgba(34,197,94,0.12)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
                    }}>{p}</div>
                  ))}
                </div>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </DashboardShell>
  );
}
