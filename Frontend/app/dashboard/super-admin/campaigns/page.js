'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import Modal, { FormField, Input, Select, Textarea, BtnPrimary, BtnGhost } from '@/components/dashboard/Modal';
import { showToast } from '@/components/dashboard/Toast';

const INIT_CAMPAIGNS = [
  { id: 'CMP-001', title: 'Monsoon Plantation Drive 2025', desc: 'Plant 10,000 trees during the monsoon season across Rajasthan.', target: 10000, raised: 7500, trees: 3200, status: 'active',    startDate: '01 Jun 2025', endDate: '30 Sep 2025', icon: '🌧️' },
  { id: 'CMP-002', title: 'Corporate Green CSR 2025',     desc: 'Partner with 50+ corporates to offset their carbon footprint.',   target: 5000,  raised: 5000, trees: 5000, status: 'completed', startDate: '01 Jan 2025', endDate: '31 Mar 2025', icon: '🏢' },
  { id: 'CMP-003', title: 'School Green Initiative',       desc: 'One tree per student in 200 government schools.',                 target: 8000,  raised: 2100, trees: 840,  status: 'active',    startDate: '15 Apr 2025', endDate: '15 Oct 2025', icon: '🏫' },
  { id: 'CMP-004', title: 'Volunteer Weekend Camp',        desc: 'Weekend plantation camps in 5 cities.',                           target: 2000,  raised: 0,    trees: 0,    status: 'upcoming',  startDate: '01 Jun 2025', endDate: '30 Jun 2025', icon: '⛺' },
];

const statusMap = {
  active:    { label: '🟢 Active',    color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
  completed: { label: '✅ Completed', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' },
  upcoming:  { label: '🔵 Upcoming',  color: '#a78bfa', bg: 'rgba(167,139,250,0.12)' },
  paused:    { label: '⏸️ Paused',   color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
};

const EMPTY_FORM = { title: '', desc: '', target: '', startDate: '', endDate: '', status: 'upcoming', icon: '🌱' };

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState(INIT_CAMPAIGNS);
  const [addOpen, setAddOpen]     = useState(false);
  const [editCamp, setEditCamp]   = useState(null);
  const [deleteCamp, setDelCamp]  = useState(null);
  const [form, setForm]           = useState(EMPTY_FORM);

  const optStyle = { background: '#071209' };

  const openAdd  = () => { setForm(EMPTY_FORM); setAddOpen(true); };
  const openEdit = (c) => { setEditCamp(c); setForm({ title: c.title, desc: c.desc, target: c.target, startDate: c.startDate, endDate: c.endDate, status: c.status, icon: c.icon }); };

  const handleAdd = () => {
    if (!form.title) { showToast({ message: 'Campaign title is required.', type: 'error' }); return; }
    const newC = { ...form, id: `CMP-${String(campaigns.length + 1).padStart(3,'0')}`, raised: 0, trees: 0 };
    setCampaigns((p) => [newC, ...p]);
    setAddOpen(false);
    showToast({ message: `Campaign "${form.title}" created!`, type: 'success' });
  };

  const handleEdit = () => {
    setCampaigns((p) => p.map((c) => c.id === editCamp.id ? { ...c, ...form } : c));
    setEditCamp(null);
    showToast({ message: `Campaign updated successfully!`, type: 'success' });
  };

  const handleDelete = () => {
    setCampaigns((p) => p.filter((c) => c.id !== deleteCamp.id));
    showToast({ message: `Campaign deleted.`, type: 'warning' });
    setDelCamp(null);
  };

  const CForm = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))', gap: 14 }}>
        <FormField label="Campaign Title" required>
          <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Monsoon Drive 2025" />
        </FormField>
        <FormField label="Status">
          <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="upcoming" style={optStyle}>Upcoming</option>
            <option value="active" style={optStyle}>Active</option>
            <option value="paused" style={optStyle}>Paused</option>
            <option value="completed" style={optStyle}>Completed</option>
          </Select>
        </FormField>
        <FormField label="Target Trees">
          <Input type="number" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} placeholder="e.g. 5000" />
        </FormField>
        <FormField label="Icon Emoji">
          <Input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="🌱" />
        </FormField>
        <FormField label="Start Date">
          <Input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
        </FormField>
        <FormField label="End Date">
          <Input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
        </FormField>
      </div>
      <FormField label="Description">
        <Textarea value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder="Describe the campaign..." rows={3} />
      </FormField>
    </div>
  );

  return (
    <DashboardShell role="super-admin" pageTitle="Campaigns" breadcrumbs={['Dashboard', 'Super Admin', 'Campaigns']}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', margin: '0 0 4px' }}>All Campaigns</h2>
          <p style={{ margin: 0, fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>{campaigns.length} campaigns total</p>
        </div>
        <button onClick={openAdd} style={{ padding: '9px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', color: '#000', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#22c55e,#4ade80)', boxShadow: '0 4px 14px rgba(34,197,94,0.25)' }}>
          + New Campaign
        </button>
      </div>

      {/* Campaign cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px),1fr))', gap: '1rem' }}>
        {campaigns.map((c, i) => {
          const s   = statusMap[c.status] || statusMap.upcoming;
          const pct = c.target ? Math.min(100, Math.round((c.raised / c.target) * 100)) : 0;
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <div style={{
                padding: '1.5rem', borderRadius: 18, background: '#071209',
                border: '1px solid rgba(34,197,94,0.10)',
                display: 'flex', flexDirection: 'column', gap: 14, height: '100%',
                boxSizing: 'border-box', transition: 'border-color 0.25s, transform 0.25s',
              }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = 'rgba(34,197,94,0.22)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = 'rgba(34,197,94,0.10)'; e.currentTarget.style.transform = 'none'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{c.icon}</div>
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '4px 10px', borderRadius: 9999, background: s.bg, color: s.color }}>{s.label}</span>
                </div>
                <div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: 6 }}>{c.title}</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>{c.desc}</div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {[['Target', `${Number(c.target).toLocaleString()} trees`, '#4ade80'], ['Raised %', `${pct}%`, '#f59e0b'], ['Trees', `🌳 ${c.trees.toLocaleString()}`, '#22c55e'], ['Period', `${c.startDate?.slice(0,6)}…`, '#94a3b8']].map(([k,v,col]) => (
                    <div key={k} style={{ padding: '8px 10px', borderRadius: 9, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.35)', marginBottom: 3 }}>{k}</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: col }}>{v}</div>
                    </div>
                  ))}
                </div>
                {/* Progress bar */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)' }}>
                    <span>Funding Progress</span><span style={{ color: '#f59e0b', fontWeight: 700 }}>{pct}%</span>
                  </div>
                  <div style={{ height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.06)' }}>
                    <div style={{ height: '100%', borderRadius: 3, width: `${pct}%`, background: pct >= 100 ? '#22c55e' : 'linear-gradient(90deg,#f59e0b,#fbbf24)', transition: 'width 0.5s' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, paddingTop: 4, borderTop: '1px solid rgba(34,197,94,0.05)' }}>
                  <button onClick={() => openEdit(c)} style={{ flex: 1, padding: '8px', borderRadius: 9, border: '1px solid rgba(59,130,246,0.2)', background: 'rgba(59,130,246,0.08)', color: '#60a5fa', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 700 }}>✏️ Edit</button>
                  <button onClick={() => setDelCamp(c)} style={{ flex: 1, padding: '8px', borderRadius: 9, border: '1px solid rgba(248,113,113,0.2)', background: 'rgba(248,113,113,0.08)', color: '#f87171', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 700 }}>🗑️ Delete</button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="📣 Create New Campaign" size="lg" footer={<><BtnGhost onClick={() => setAddOpen(false)}>Cancel</BtnGhost><BtnPrimary onClick={handleAdd}>Create Campaign</BtnPrimary></>}><CForm /></Modal>
      <Modal open={!!editCamp} onClose={() => setEditCamp(null)} title={`✏️ Edit — ${editCamp?.title}`} size="lg" footer={<><BtnGhost onClick={() => setEditCamp(null)}>Cancel</BtnGhost><BtnPrimary onClick={handleEdit}>Save Changes</BtnPrimary></>}><CForm /></Modal>
      <Modal open={!!deleteCamp} onClose={() => setDelCamp(null)} title="🗑️ Delete Campaign" size="sm" footer={<><BtnGhost onClick={() => setDelCamp(null)}>Cancel</BtnGhost><button onClick={handleDelete} style={{ padding: '10px 24px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', color: '#fff', background: '#ef4444', border: 'none', cursor: 'pointer' }}>Delete</button></>}>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', margin: 0 }}>Delete <strong style={{ color: '#fff' }}>{deleteCamp?.title}</strong>? This cannot be undone.</p>
      </Modal>
    </DashboardShell>
  );
}
