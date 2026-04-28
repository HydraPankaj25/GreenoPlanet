'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import Modal, { FormField, Input, Select, BtnPrimary, BtnGhost } from '@/components/dashboard/Modal';
import { showToast } from '@/components/dashboard/Toast';

const INIT_USERS = [
  { id: 'USR-001', name: 'Riya Kapoor',   email: 'riya@gtp.in',    role: 'super_admin', status: 'active',   joined: '12 Jan 2024', trees: 0,  avatar: 'RK' },
  { id: 'USR-002', name: 'Meera Joshi',   email: 'meera@gtp.in',   role: 'staff',       status: 'active',   joined: '15 Feb 2024', trees: 0,  avatar: 'MJ' },
  { id: 'USR-003', name: 'Aarav Kumar',   email: 'aarav@gtp.in',   role: 'volunteer',   status: 'active',   joined: '20 Feb 2024', trees: 48, avatar: 'AK' },
  { id: 'USR-004', name: 'Priya Sharma',  email: 'priya@gtp.in',   role: 'donor',       status: 'active',   joined: '01 Mar 2024', trees: 12, avatar: 'PS' },
  { id: 'USR-005', name: 'Rahul Mehta',   email: 'rahul@gtp.in',   role: 'donor',       status: 'active',   joined: '05 Mar 2024', trees: 5,  avatar: 'RM' },
  { id: 'USR-006', name: 'Vikram Patel',  email: 'vikram@gtp.in',  role: 'volunteer',   status: 'inactive', joined: '10 Mar 2024', trees: 22, avatar: 'VP' },
  { id: 'USR-007', name: 'Ananya Singh',  email: 'ananya@gtp.in',  role: 'donor',       status: 'active',   joined: '18 Mar 2024', trees: 20, avatar: 'AS' },
  { id: 'USR-008', name: 'Kiran Dev',     email: 'kiran@gtp.in',   role: 'staff',       status: 'active',   joined: '22 Mar 2024', trees: 0,  avatar: 'KD' },
  { id: 'USR-009', name: 'Sanjay Rawat',  email: 'sanjay@gtp.in',  role: 'volunteer',   status: 'active',   joined: '01 Apr 2024', trees: 61, avatar: 'SR' },
  { id: 'USR-010', name: 'Kavita Rao',    email: 'kavita@gtp.in',  role: 'donor',       status: 'active',   joined: '08 Apr 2024', trees: 15, avatar: 'KR' },
];

const roleConfig = {
  super_admin: { label: 'Super Admin', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  staff:       { label: 'Staff',       color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  volunteer:   { label: 'Volunteer',   color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
  donor:       { label: 'Donor',       color: '#a78bfa', bg: 'rgba(167,139,250,0.12)' },
};

const EMPTY_FORM = { name: '', email: '', role: 'donor', status: 'active', password: '' };

function RoleBadge({ role }) {
  const rc = roleConfig[role] || { label: role, color: '#fff', bg: 'rgba(255,255,255,0.1)' };
  return <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '3px 10px', borderRadius: 9999, background: rc.bg, color: rc.color }}>{rc.label}</span>;
}

function StatusDot({ status }) {
  const active = status === 'active';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: active ? '#22c55e' : '#94a3b8', boxShadow: active ? '0 0 6px rgba(34,197,94,0.7)' : 'none' }} />
      <span style={{ fontSize: '0.75rem', color: active ? '#4ade80' : '#94a3b8', fontWeight: 600 }}>{active ? 'Active' : 'Inactive'}</span>
    </span>
  );
}

const optStyle = { background: '#071209' };

export default function UsersPage() {
  const [users, setUsers]           = useState(INIT_USERS);
  const [search, setSearch]         = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [sortField, setSortField]   = useState('name');
  const [addOpen, setAddOpen]       = useState(false);
  const [editUser, setEditUser]     = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);
  const [form, setForm]             = useState(EMPTY_FORM);

  const filtered = users
    .filter((u) => {
      const q = search.toLowerCase();
      const mQ = u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.id.toLowerCase().includes(q);
      const mR = roleFilter === 'all' || u.role === roleFilter;
      return mQ && mR;
    })
    .sort((a, b) => (a[sortField] > b[sortField] ? 1 : -1));

  const stats = {
    total: users.length,
    active: users.filter((u) => u.status === 'active').length,
    donors: users.filter((u) => u.role === 'donor').length,
    volunteers: users.filter((u) => u.role === 'volunteer').length,
  };

  /* ── Add user ── */
  const openAdd = () => { setForm(EMPTY_FORM); setAddOpen(true); };
  const handleAdd = () => {
    if (!form.name || !form.email) { showToast({ message: 'Name and email are required.', type: 'error' }); return; }
    const newUser = {
      ...form,
      id:     `USR-${String(users.length + 1).padStart(3, '0')}`,
      avatar: form.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
      joined: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      trees:  0,
    };
    setUsers((prev) => [newUser, ...prev]);
    setAddOpen(false);
    showToast({ message: `User "${form.name}" added successfully!`, type: 'success' });
  };

  /* ── Edit user ── */
  const openEdit = (u) => { setEditUser(u); setForm({ name: u.name, email: u.email, role: u.role, status: u.status, password: '' }); };
  const handleEdit = () => {
    if (!form.name || !form.email) { showToast({ message: 'Name and email are required.', type: 'error' }); return; }
    setUsers((prev) => prev.map((u) => u.id === editUser.id ? { ...u, ...form } : u));
    setEditUser(null);
    showToast({ message: `User "${form.name}" updated successfully!`, type: 'success' });
  };

  /* ── Delete user ── */
  const handleDelete = () => {
    setUsers((prev) => prev.filter((u) => u.id !== deleteUser.id));
    showToast({ message: `User "${deleteUser.name}" deleted.`, type: 'warning' });
    setDeleteUser(null);
  };

  /* ── Form grid ── */
  const UserForm = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px),1fr))', gap: 14 }}>
      <FormField label="Full Name" required>
        <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Priya Sharma" />
      </FormField>
      <FormField label="Email Address" required>
        <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="user@gtp.in" />
      </FormField>
      <FormField label="Role" required>
        <Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="super_admin" style={optStyle}>Super Admin</option>
          <option value="staff" style={optStyle}>Staff</option>
          <option value="volunteer" style={optStyle}>Volunteer</option>
          <option value="donor" style={optStyle}>Donor</option>
        </Select>
      </FormField>
      <FormField label="Status">
        <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="active" style={optStyle}>Active</option>
          <option value="inactive" style={optStyle}>Inactive</option>
        </Select>
      </FormField>
      <FormField label={editUser ? 'New Password (leave blank to keep)' : 'Password'} required={!editUser}>
        <Input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
      </FormField>
    </div>
  );

  const avatarBg = (i) => `hsl(${i * 47},50%,25%)`;

  return (
    <DashboardShell role="super-admin" pageTitle="User Management" breadcrumbs={['Dashboard', 'Super Admin', 'Users']}>
      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,160px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Total Users',  val: stats.total,      color: '#fff',    icon: '👥' },
          { label: 'Active',       val: stats.active,     color: '#4ade80', icon: '✅' },
          { label: 'Donors',       val: stats.donors,     color: '#a78bfa', icon: '💰' },
          { label: 'Volunteers',   val: stats.volunteers, color: '#22c55e', icon: '👷' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <div style={{ padding: '1rem 1.25rem', borderRadius: 14, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.5rem', color: s.color, lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600, marginTop: 2 }}>{s.label}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Table card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' }}>
          {/* Toolbar */}
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 10, background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.10)', minWidth: 180, flex: 1 }}>
                <span style={{ opacity: 0.4, fontSize: 13 }}>🔍</span>
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..."
                  style={{ background: 'none', border: 'none', outline: 'none', color: '#fff', fontSize: '0.82rem', width: '100%' }} />
              </div>
              <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: 10, fontSize: '0.82rem', background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.10)', color: '#fff', outline: 'none' }}>
                <option value="all" style={optStyle}>All Roles</option>
                <option value="super_admin" style={optStyle}>Super Admin</option>
                <option value="staff" style={optStyle}>Staff</option>
                <option value="volunteer" style={optStyle}>Volunteer</option>
                <option value="donor" style={optStyle}>Donor</option>
              </select>
            </div>
            <button onClick={openAdd} style={{
              padding: '9px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.82rem',
              color: '#000', border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg,#22c55e,#4ade80)',
              boxShadow: '0 4px 14px rgba(34,197,94,0.25)', whiteSpace: 'nowrap',
            }}>+ Add User</button>
          </div>

          {/* Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', minWidth: 700 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(34,197,94,0.08)', background: 'rgba(34,197,94,0.02)' }}>
                  {[['User','name'],['ID','id'],['Role','role'],['Status','status'],['Trees','trees'],['Joined','joined'],['Actions',null]].map(([h, f]) => (
                    <th key={h} onClick={() => f && setSortField(f)} style={{
                      padding: '12px 16px', textAlign: 'left', fontSize: '0.65rem', fontWeight: 700,
                      color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', whiteSpace: 'nowrap',
                      cursor: f ? 'pointer' : 'default', userSelect: 'none',
                    }}>
                      {h} {f && sortField === f && <span style={{ color: '#4ade80' }}>↑</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => (
                  <tr key={u.id}
                    style={{ borderBottom: '1px solid rgba(34,197,94,0.04)', transition: 'background 0.15s' }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(34,197,94,0.03)'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 34, height: 34, borderRadius: 9, flexShrink: 0, background: avatarBg(i), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700, color: '#fff' }}>{u.avatar}</div>
                        <div>
                          <div style={{ fontWeight: 600, color: '#fff', whiteSpace: 'nowrap' }}>{u.name}</div>
                          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px', color: 'rgba(255,255,255,0.35)', fontFamily: 'monospace', fontSize: '0.72rem', whiteSpace: 'nowrap' }}>{u.id}</td>
                    <td style={{ padding: '13px 16px' }}><RoleBadge role={u.role} /></td>
                    <td style={{ padding: '13px 16px' }}><StatusDot status={u.status} /></td>
                    <td style={{ padding: '13px 16px', color: '#4ade80', fontWeight: 700 }}>🌳 {u.trees}</td>
                    <td style={{ padding: '13px 16px', color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem', whiteSpace: 'nowrap' }}>{u.joined}</td>
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button title="Edit" onClick={() => openEdit(u)} style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid rgba(59,130,246,0.25)', background: 'rgba(59,130,246,0.12)', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.15s' }}
                          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>✏️</button>
                        <button title="Delete" onClick={() => setDeleteUser(u)} style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid rgba(248,113,113,0.25)', background: 'rgba(248,113,113,0.12)', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.15s' }}
                          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ padding: '0.875rem 1.5rem', borderTop: '1px solid rgba(34,197,94,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)' }}>Showing {filtered.length} of {users.length} users</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {[1, 2, 3].map((p) => (
                <button key={p} style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid rgba(34,197,94,0.15)', background: p === 1 ? 'rgba(34,197,94,0.15)' : 'rgba(34,197,94,0.04)', color: p === 1 ? '#4ade80' : 'rgba(255,255,255,0.45)', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>{p}</button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Add Modal ── */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="➕ Add New User" size="lg"
        footer={<><BtnGhost onClick={() => setAddOpen(false)}>Cancel</BtnGhost><BtnPrimary onClick={handleAdd}>Add User</BtnPrimary></>}
      >
        <UserForm />
      </Modal>

      {/* ── Edit Modal ── */}
      <Modal open={!!editUser} onClose={() => setEditUser(null)} title={`✏️ Edit User — ${editUser?.name}`} size="lg"
        footer={<><BtnGhost onClick={() => setEditUser(null)}>Cancel</BtnGhost><BtnPrimary onClick={handleEdit}>Save Changes</BtnPrimary></>}
      >
        <UserForm />
      </Modal>

      {/* ── Delete Confirm ── */}
      <Modal open={!!deleteUser} onClose={() => setDeleteUser(null)} title="🗑️ Delete User" size="sm"
        footer={<><BtnGhost onClick={() => setDeleteUser(null)}>Cancel</BtnGhost>
          <button onClick={handleDelete} style={{ padding: '10px 24px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', color: '#fff', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#ef4444,#f87171)' }}>Delete</button>
        </>}
      >
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', margin: 0 }}>
          Are you sure you want to delete <strong style={{ color: '#fff' }}>{deleteUser?.name}</strong>? This action cannot be undone.
        </p>
      </Modal>
    </DashboardShell>
  );
}
