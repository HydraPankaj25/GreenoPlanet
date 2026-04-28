'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import Modal, { BtnGhost } from '@/components/dashboard/Modal';

const donations = [
  { id: 'DON-8821', amount: 5000,  trees: 5,  method: 'Razorpay',   status: 'success',  date: '10 Apr 2024', txn: 'pay_ABC123', trees_ids: ['TRE-0921'] },
  { id: 'DON-8715', amount: 2500,  trees: 2,  method: 'UPI',         status: 'success',  date: '18 Mar 2024', txn: 'pay_DEF456', trees_ids: ['TRE-0917'] },
  { id: 'DON-8601', amount: 10000, trees: 10, method: 'Credit Card', status: 'success',  date: '22 Jan 2024', txn: 'pay_GHI789', trees_ids: ['TRE-0904','TRE-0899','TRE-0887'] },
  { id: 'DON-8540', amount: 1000,  trees: 1,  method: 'UPI',         status: 'refunded', date: '05 Jan 2024', txn: 'pay_JKL012', trees_ids: [] },
];

const statusMap = {
  success:  { label: '✅ Success',  color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
  pending:  { label: '⏳ Pending',  color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  refunded: { label: '↩️ Refunded', color: '#94a3b8', bg: 'rgba(148,163,184,0.12)' },
  failed:   { label: '❌ Failed',   color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
};

export default function DonorDonationsPage() {
  const [selected, setSelected] = useState(null);

  const totalSpent = donations.filter((d) => d.status === 'success').reduce((a, d) => a + d.amount, 0);
  const totalTrees = donations.filter((d) => d.status === 'success').reduce((a, d) => a + d.trees, 0);

  return (
    <DashboardShell role="donor" pageTitle="My Donations" breadcrumbs={['Dashboard', 'Donor', 'Donations']}>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,170px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { l: 'Total Donated',  v: `₹${totalSpent.toLocaleString()}`, color: '#fbbf24', icon: '💰' },
          { l: 'Transactions',   v: donations.length,                    color: '#fff',    icon: '📄' },
          { l: 'Trees Funded',   v: totalTrees,                          color: '#4ade80', icon: '🌳' },
          { l: 'CO₂ Offset',     v: `${(totalTrees * 21)} kg`,           color: '#34d399', icon: '🌍' },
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

      {/* Donation cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {donations.map((d, i) => {
          const s = statusMap[d.status] || statusMap.pending;
          return (
            <motion.div key={d.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <div style={{
                padding: '1.25rem 1.5rem', borderRadius: 18, background: '#071209',
                border: '1px solid rgba(34,197,94,0.10)',
                display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16,
                transition: 'border-color 0.2s',
              }}
                onMouseOver={(e) => e.currentTarget.style.borderColor = 'rgba(34,197,94,0.2)'}
                onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(34,197,94,0.10)'}
              >
                {/* Amount */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>💰</div>
                  <div>
                    <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.3rem', color: '#fbbf24' }}>₹{d.amount.toLocaleString()}</div>
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>🌳 {d.trees} tree{d.trees !== 1 ? 's' : ''} funded</div>
                  </div>
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 160 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 6 }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)' }}>📅 {d.date}</span>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)' }}>💳 {d.method}</span>
                  </div>
                  <div style={{ fontFamily: 'monospace', fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)' }}>{d.txn}</div>
                </div>

                {/* Status + actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '4px 12px', borderRadius: 9999, background: s.bg, color: s.color }}>{s.label}</span>
                  <button onClick={() => setSelected(d)} style={{ padding: '7px 14px', borderRadius: 9, fontSize: '0.75rem', fontWeight: 700, color: '#4ade80', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)', cursor: 'pointer' }}>Receipt →</button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Receipt Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`🧾 Donation Receipt — ${selected?.id}`} size="sm"
        footer={
          <div style={{ display: 'flex', gap: 10, width: '100%', justifyContent: 'space-between' }}>
            <button style={{ padding: '9px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.82rem', color: '#000', background: 'linear-gradient(135deg,#22c55e,#4ade80)', border: 'none', cursor: 'pointer' }}>⬇️ Download PDF</button>
            <BtnGhost onClick={() => setSelected(null)}>Close</BtnGhost>
          </div>
        }
      >
        {selected && (
          <div>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '1.5rem', padding: '1.5rem', background: 'rgba(34,197,94,0.06)', borderRadius: 14, border: '1px solid rgba(34,197,94,0.12)' }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🌿</div>
              <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>GreenoPlanet Foundation</div>
              <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>80G Tax Exempt · CIN: U85190DL2023NPL412345</div>
            </div>

            {[
              ['Receipt No.', selected.id],
              ['Amount', `₹${selected.amount.toLocaleString()}`],
              ['Trees Funded', `🌳 ${selected.trees}`],
              ['Payment Method', selected.method],
              ['Transaction ID', selected.txn],
              ['Date', selected.date],
              ['Status', statusMap[selected.status]?.label || selected.status],
              ['Tax Benefit', `₹${Math.round(selected.amount * 0.5).toLocaleString()} (50% u/s 80G)`],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid rgba(34,197,94,0.06)' }}>
                <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600 }}>{k}</span>
                <span style={{ fontSize: '0.82rem', color: '#fff', fontWeight: 600 }}>{v}</span>
              </div>
            ))}

            <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 10, background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.12)', fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
              This receipt is auto-generated and valid for income tax filing under Section 80G of the Income Tax Act, 1961.
            </div>
          </div>
        )}
      </Modal>
    </DashboardShell>
  );
}
