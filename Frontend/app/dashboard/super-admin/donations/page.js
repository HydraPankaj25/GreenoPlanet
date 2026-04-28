'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import Modal, { FormField, Input, Select, Textarea, BtnPrimary, BtnGhost } from '@/components/dashboard/Modal';
import { showToast } from '@/components/dashboard/Toast';

const INIT_DONATIONS = [
  { id: 'DON-8821', donor: 'Priya Sharma',  email: 'priya@gtp.in',  amount: 5000,  trees: 5,  status: 'success', method: 'Razorpay', date: '18 Apr 2024', txn: 'pay_ABC123' },
  { id: 'DON-8820', donor: 'Rahul Mehta',   email: 'rahul@gtp.in',  amount: 2500,  trees: 2,  status: 'success', method: 'UPI',      date: '18 Apr 2024', txn: 'pay_DEF456' },
  { id: 'DON-8819', donor: 'Ananya Singh',  email: 'ananya@gtp.in', amount: 10000, trees: 10, status: 'success', method: 'Card',     date: '17 Apr 2024', txn: 'pay_GHI789' },
  { id: 'DON-8818', donor: 'Vikram Patel',  email: 'vikram@gtp.in', amount: 1000,  trees: 1,  status: 'pending', method: 'Net Banking', date: '17 Apr 2024', txn: 'pay_JKL012' },
  { id: 'DON-8817', donor: 'Kavita Rao',    email: 'kavita@gtp.in', amount: 7500,  trees: 7,  status: 'success', method: 'Razorpay', date: '16 Apr 2024', txn: 'pay_MNO345' },
  { id: 'DON-8816', donor: 'Suresh Kumar',  email: 'suresh@gtp.in', amount: 3000,  trees: 3,  status: 'failed',  method: 'Card',     date: '15 Apr 2024', txn: 'pay_PQR678' },
  { id: 'DON-8815', donor: 'Deepa Nair',    email: 'deepa@gtp.in',  amount: 500,   trees: 0,  status: 'refunded',method: 'UPI',      date: '14 Apr 2024', txn: 'pay_STU901' },
];

const statusMap = {
  success:  { label: 'Success',  color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
  pending:  { label: 'Pending',  color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  failed:   { label: 'Failed',   color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
  refunded: { label: 'Refunded', color: '#94a3b8', bg: 'rgba(148,163,184,0.12)' },
};

const optStyle = { background: '#071209' };

export default function DonationsPage() {
  const [donations, setDonations] = useState(INIT_DONATIONS);
  const [search, setSearch]       = useState('');
  const [statusF, setStatusF]     = useState('all');
  const [viewDon, setViewDon]     = useState(null);

  const filtered = donations.filter((d) => {
    const q = search.toLowerCase();
    return (d.donor.toLowerCase().includes(q) || d.id.toLowerCase().includes(q)) &&
           (statusF === 'all' || d.status === statusF);
  });

  const total   = donations.filter((d) => d.status === 'success').reduce((a, d) => a + d.amount, 0);
  const pending = donations.filter((d) => d.status === 'pending').length;
  const failed  = donations.filter((d) => d.status === 'failed').length;

  const handleRefund = (d) => {
    setDonations((prev) => prev.map((x) => x.id === d.id ? { ...x, status: 'refunded' } : x));
    setViewDon(null);
    showToast({ message: `Refund initiated for ${d.donor}`, type: 'info' });
  };

  return (
    <DashboardShell role="super-admin" pageTitle="Donations" breadcrumbs={['Dashboard', 'Super Admin', 'Donations']}>
      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,170px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { l: 'Total Revenue',    v: `₹${total.toLocaleString()}`, color: '#f59e0b', icon: '💰' },
          { l: 'Transactions',     v: donations.length,             color: '#fff',    icon: '📄' },
          { l: 'Pending',          v: pending,                      color: '#f59e0b', icon: '⏳' },
          { l: 'Failed',           v: failed,                       color: '#f87171', icon: '❌' },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <div style={{ padding: '1rem 1.25rem', borderRadius: 14, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.4rem', color: s.color, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600, marginTop: 2 }}>{s.l}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 10, background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.10)', flex: 1, minWidth: 180 }}>
              <span style={{ opacity: 0.4, fontSize: 13 }}>🔍</span>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search donor / ID..."
                style={{ background: 'none', border: 'none', outline: 'none', color: '#fff', fontSize: '0.82rem', width: '100%' }} />
            </div>
            <select value={statusF} onChange={(e) => setStatusF(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: 10, fontSize: '0.82rem', background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.10)', color: '#fff', outline: 'none' }}>
              <option value="all" style={optStyle}>All Status</option>
              <option value="success" style={optStyle}>Success</option>
              <option value="pending" style={optStyle}>Pending</option>
              <option value="failed" style={optStyle}>Failed</option>
              <option value="refunded" style={optStyle}>Refunded</option>
            </select>
            <button onClick={() => showToast({ message: 'Exporting CSV...', type: 'info' })} style={{ padding: '8px 16px', borderRadius: 10, fontWeight: 700, fontSize: '0.78rem', color: '#4ade80', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)', cursor: 'pointer', whiteSpace: 'nowrap' }}>Export CSV</button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', minWidth: 750 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(34,197,94,0.08)', background: 'rgba(34,197,94,0.02)' }}>
                  {['Donor', 'Txn ID', 'Amount', 'Trees', 'Method', 'Status', 'Date', 'Actions'].map((h) => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => {
                  const s = statusMap[d.status] || statusMap.pending;
                  return (
                    <tr key={d.id}
                      style={{ borderBottom: '1px solid rgba(34,197,94,0.04)', transition: 'background 0.15s' }}
                      onMouseOver={(e) => e.currentTarget.style.background = 'rgba(34,197,94,0.03)'}
                      onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '13px 16px' }}>
                        <div style={{ fontWeight: 600, color: '#fff' }}>{d.donor}</div>
                        <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>{d.email}</div>
                      </td>
                      <td style={{ padding: '13px 16px', fontFamily: 'monospace', fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)' }}>{d.txn}</td>
                      <td style={{ padding: '13px 16px', fontWeight: 700, color: '#fbbf24' }}>₹{d.amount.toLocaleString()}</td>
                      <td style={{ padding: '13px 16px', color: '#4ade80', fontWeight: 600 }}>🌳 {d.trees}</td>
                      <td style={{ padding: '13px 16px', color: 'rgba(255,255,255,0.6)', whiteSpace: 'nowrap' }}>{d.method}</td>
                      <td style={{ padding: '13px 16px' }}>
                        <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '3px 10px', borderRadius: 9999, background: s.bg, color: s.color }}>{s.label}</span>
                      </td>
                      <td style={{ padding: '13px 16px', color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem', whiteSpace: 'nowrap' }}>{d.date}</td>
                      <td style={{ padding: '13px 16px' }}>
                        <button onClick={() => setViewDon(d)} style={{ padding: '5px 12px', borderRadius: 8, border: '1px solid rgba(34,197,94,0.2)', background: 'rgba(34,197,94,0.08)', color: '#4ade80', cursor: 'pointer', fontSize: '0.72rem', fontWeight: 700 }}>👁️ View</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div style={{ padding: '0.875rem 1.5rem', borderTop: '1px solid rgba(34,197,94,0.06)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)' }}>
            Showing {filtered.length} of {donations.length} transactions
          </div>
        </div>
      </motion.div>

      {/* View Modal */}
      <Modal open={!!viewDon} onClose={() => setViewDon(null)} title={`💰 Donation Details — ${viewDon?.id}`} size="sm"
        footer={
          <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between', width: '100%' }}>
            {viewDon?.status === 'success' && (
              <button onClick={() => handleRefund(viewDon)} style={{ padding: '10px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.82rem', color: '#fff', border: 'none', cursor: 'pointer', background: 'rgba(248,113,113,0.2)', border: '1px solid rgba(248,113,113,0.3)', color: '#f87171' }}>
                Initiate Refund
              </button>
            )}
            <BtnGhost onClick={() => setViewDon(null)}>Close</BtnGhost>
          </div>
        }
      >
        {viewDon && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              ['Donor', viewDon.donor],
              ['Email', viewDon.email],
              ['Amount', `₹${viewDon.amount.toLocaleString()}`],
              ['Trees Assigned', `🌳 ${viewDon.trees}`],
              ['Payment Method', viewDon.method],
              ['Transaction ID', viewDon.txn],
              ['Date', viewDon.date],
              ['Status', viewDon.status.toUpperCase()],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(34,197,94,0.06)' }}>
                <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600 }}>{k}</span>
                <span style={{ fontSize: '0.82rem', color: '#fff', fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </DashboardShell>
  );
}
