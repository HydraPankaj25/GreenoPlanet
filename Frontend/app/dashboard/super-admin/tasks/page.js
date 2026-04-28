'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import Modal, { FormField, Input, Select, Textarea, BtnPrimary, BtnGhost } from '@/components/dashboard/Modal';
import { showToast } from '@/components/dashboard/Toast';

const VOLUNTEERS = ['Aarav Kumar', 'Sanjay Rawat', 'Vikram Patel'];
const TREES_LIST = ['TRE-0921 — Neem, Jaipur', 'TRE-0920 — Peepal, Lucknow', 'TRE-0919 — Mango, Pune', 'TRE-0918 — Banyan, Bhopal'];

const INIT_TASKS = [
  { id: 'TSK-001', volunteer: 'Aarav Kumar',  tree: 'TRE-0921', treeN: 'Neem Tree',   location: 'Jaipur',  status: 'completed',   due: '15 Jan 2024', notes: 'Water daily for first week' },
  { id: 'TSK-002', volunteer: 'Sanjay Rawat', tree: 'TRE-0920', treeN: 'Peepal Tree', location: 'Lucknow', status: 'in_progress',  due: '20 Apr 2024', notes: 'Apply fertilizer' },
  { id: 'TSK-003', volunteer: 'Vikram Patel', tree: 'TRE-0919', treeN: 'Mango Tree',  location: 'Pune',    status: 'pending',      due: '25 Apr 2024', notes: 'Check water levels' },
  { id: 'TSK-004', volunteer: 'Aarav Kumar',  tree: 'TRE-0918', treeN: 'Banyan Tree', location: 'Bhopal',  status: 'pending',      due: '30 Apr 2024', notes: '' },
  { id: 'TSK-005', volunteer: 'Sanjay Rawat', tree: 'TRE-0917', treeN: 'Gulmohar',    location: 'Hyderabad',status:'completed',     due: '01 Apr 2024', notes: 'Pruning required' },
];

const statusMap = {
  pending:     { label: '⏳ Pending',     color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  in_progress: { label: '🔄 In Progress', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  completed:   { label: '✅ Completed',   color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
};

const EMPTY_FORM = { volunteer: VOLUNTEERS[0], tree: TREES_LIST[0], due: '', notes: '', status: 'pending' };
const optStyle = { background: '#071209' };

export default function TasksPage() {
  const [tasks, setTasks]         = useState(INIT_TASKS);
  const [addOpen, setAddOpen]     = useState(false);
  const [editTask, setEditTask]   = useState(null);
  const [deleteTask, setDelTask]  = useState(null);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [statusF, setStatusF]     = useState('all');

  const filtered = tasks.filter((t) => statusF === 'all' || t.status === statusF);

  const counts = { total: tasks.length, pending: tasks.filter((t) => t.status === 'pending').length, in_progress: tasks.filter((t) => t.status === 'in_progress').length, completed: tasks.filter((t) => t.status === 'completed').length };

  const openAdd  = () => { setForm(EMPTY_FORM); setAddOpen(true); };
  const openEdit = (t) => { setEditTask(t); setForm({ volunteer: t.volunteer, tree: `${t.tree} — ${t.treeN}, ${t.location}`, due: t.due, notes: t.notes, status: t.status }); };

  const handleAdd = () => {
    const [treeId, rest] = (form.tree || '').split(' — ');
    const [treeN, loc]   = (rest || ' — ').split(', ');
    const newT = { ...form, id: `TSK-${String(tasks.length + 1).padStart(3,'0')}`, tree: treeId?.trim(), treeN: treeN?.trim(), location: loc?.trim() };
    setTasks((p) => [newT, ...p]);
    setAddOpen(false);
    showToast({ message: `Task assigned to ${form.volunteer}`, type: 'success' });
  };

  const handleEdit = () => {
    setTasks((p) => p.map((t) => t.id === editTask.id ? { ...t, ...form } : t));
    setEditTask(null);
    showToast({ message: 'Task updated successfully!', type: 'success' });
  };

  const handleDelete = () => {
    setTasks((p) => p.filter((t) => t.id !== deleteTask.id));
    showToast({ message: 'Task deleted.', type: 'warning' });
    setDelTask(null);
  };

  const TForm = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))', gap: 14 }}>
      <FormField label="Volunteer" required>
        <Select value={form.volunteer} onChange={(e) => setForm({ ...form, volunteer: e.target.value })}>
          {VOLUNTEERS.map((v) => <option key={v} value={v} style={optStyle}>{v}</option>)}
        </Select>
      </FormField>
      <FormField label="Tree" required>
        <Select value={form.tree} onChange={(e) => setForm({ ...form, tree: e.target.value })}>
          {TREES_LIST.map((t) => <option key={t} value={t} style={optStyle}>{t}</option>)}
        </Select>
      </FormField>
      <FormField label="Due Date">
        <Input type="date" value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} />
      </FormField>
      <FormField label="Status">
        <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="pending" style={optStyle}>Pending</option>
          <option value="in_progress" style={optStyle}>In Progress</option>
          <option value="completed" style={optStyle}>Completed</option>
        </Select>
      </FormField>
      <div style={{ gridColumn: '1 / -1' }}>
        <FormField label="Notes">
          <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Additional instructions..." />
        </FormField>
      </div>
    </div>
  );

  return (
    <DashboardShell role="super-admin" pageTitle="Task Management" breadcrumbs={['Dashboard', 'Super Admin', 'Tasks']}>
      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,160px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { l: 'Total Tasks',  v: counts.total,       color: '#fff',    icon: '📋' },
          { l: 'Pending',      v: counts.pending,     color: '#f59e0b', icon: '⏳' },
          { l: 'In Progress',  v: counts.in_progress, color: '#3b82f6', icon: '🔄' },
          { l: 'Completed',    v: counts.completed,   color: '#22c55e', icon: '✅' },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <div style={{ padding: '1rem 1.25rem', borderRadius: 14, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.5rem', color: s.color, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600, marginTop: 2 }}>{s.l}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[['all','All'],['pending','Pending'],['in_progress','In Progress'],['completed','Completed']].map(([v,l]) => (
                <button key={v} onClick={() => setStatusF(v)} style={{ padding: '7px 14px', borderRadius: 9, fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.2s', border: '1px solid', borderColor: statusF === v ? 'rgba(34,197,94,0.35)' : 'rgba(34,197,94,0.1)', background: statusF === v ? 'rgba(34,197,94,0.12)' : 'rgba(34,197,94,0.04)', color: statusF === v ? '#4ade80' : 'rgba(255,255,255,0.5)' }}>{l}</button>
              ))}
            </div>
            <button onClick={openAdd} style={{ padding: '9px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.82rem', color: '#000', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#22c55e,#4ade80)', whiteSpace: 'nowrap' }}>+ Assign Task</button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', minWidth: 700 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(34,197,94,0.08)', background: 'rgba(34,197,94,0.02)' }}>
                  {['Task ID','Volunteer','Tree','Location','Status','Due Date','Notes','Actions'].map((h) => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => {
                  const s = statusMap[t.status] || statusMap.pending;
                  return (
                    <tr key={t.id}
                      style={{ borderBottom: '1px solid rgba(34,197,94,0.04)', transition: 'background 0.15s' }}
                      onMouseOver={(e) => e.currentTarget.style.background = 'rgba(34,197,94,0.03)'}
                      onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '13px 16px', fontFamily: 'monospace', fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)' }}>{t.id}</td>
                      <td style={{ padding: '13px 16px', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap' }}>👷 {t.volunteer}</td>
                      <td style={{ padding: '13px 16px' }}>
                        <div style={{ fontWeight: 600, color: '#4ade80' }}>🌳 {t.treeN}</div>
                        <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>{t.tree}</div>
                      </td>
                      <td style={{ padding: '13px 16px', color: 'rgba(255,255,255,0.55)', whiteSpace: 'nowrap' }}>📍 {t.location}</td>
                      <td style={{ padding: '13px 16px' }}><span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '3px 10px', borderRadius: 9999, background: s.bg, color: s.color }}>{s.label}</span></td>
                      <td style={{ padding: '13px 16px', color: 'rgba(255,255,255,0.5)', whiteSpace: 'nowrap', fontSize: '0.75rem' }}>{t.due}</td>
                      <td style={{ padding: '13px 16px', color: 'rgba(255,255,255,0.45)', fontSize: '0.75rem', maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.notes || '—'}</td>
                      <td style={{ padding: '13px 16px' }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button onClick={() => openEdit(t)} style={{ width: 30, height: 30, borderRadius: 7, border: '1px solid rgba(59,130,246,0.25)', background: 'rgba(59,130,246,0.12)', cursor: 'pointer', fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✏️</button>
                          <button onClick={() => setDelTask(t)}  style={{ width: 30, height: 30, borderRadius: 7, border: '1px solid rgba(248,113,113,0.25)', background: 'rgba(248,113,113,0.12)', cursor: 'pointer', fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="📋 Assign New Task" size="lg" footer={<><BtnGhost onClick={() => setAddOpen(false)}>Cancel</BtnGhost><BtnPrimary onClick={handleAdd}>Assign Task</BtnPrimary></>}><TForm /></Modal>
      <Modal open={!!editTask} onClose={() => setEditTask(null)} title={`✏️ Edit Task — ${editTask?.id}`} size="lg" footer={<><BtnGhost onClick={() => setEditTask(null)}>Cancel</BtnGhost><BtnPrimary onClick={handleEdit}>Save Changes</BtnPrimary></>}><TForm /></Modal>
      <Modal open={!!deleteTask} onClose={() => setDelTask(null)} title="🗑️ Delete Task" size="sm" footer={<><BtnGhost onClick={() => setDelTask(null)}>Cancel</BtnGhost><button onClick={handleDelete} style={{ padding: '10px 24px', borderRadius: 10, fontWeight: 700, color: '#fff', background: '#ef4444', border: 'none', cursor: 'pointer' }}>Delete</button></>}>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', margin: 0 }}>Delete task <strong style={{ color: '#fff' }}>{deleteTask?.id}</strong>? This action cannot be undone.</p>
      </Modal>
    </DashboardShell>
  );
}
