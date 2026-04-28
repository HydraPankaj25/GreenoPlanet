'use client';

import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { showToast } from '@/components/dashboard/Toast';

const certs = [
  { year: 'FY 2023-24', trees: 5, amount: '₹17,500', tax: '₹8,750', id: 'CERT-2024-001', date: '25 Apr 2024' },
  { year: 'FY 2022-23', trees: 2, amount: '₹8,000',  tax: '₹4,000', id: 'CERT-2023-001', date: '10 Apr 2023' },
];

export default function CertificatesPage() {
  return (
    <DashboardShell role="donor" pageTitle="Certificates" breadcrumbs={['Dashboard', 'Donor', 'Certificates']}>
      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {certs.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <div style={{
              padding: '1.75rem', borderRadius: 20, background: '#071209',
              border: '1px solid rgba(34,197,94,0.15)',
              backgroundImage: 'repeating-linear-gradient(45deg,rgba(34,197,94,0.015) 0px,rgba(34,197,94,0.015) 1px,transparent 1px,transparent 20px)',
            }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
                <div style={{ width: 70, height: 70, borderRadius: 18, background: 'linear-gradient(135deg,rgba(245,158,11,0.15),rgba(251,191,36,0.08))', border: '1px solid rgba(245,158,11,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, flexShrink: 0 }}>🎖️</div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.1rem', color: '#fff', marginBottom: 4 }}>80G Tax Exemption Certificate</div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>{c.year} · Issued: {c.date}</div>
                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: '0.8rem' }}>
                    <span style={{ color: '#fbbf24', fontWeight: 700 }}>Donation: {c.amount}</span>
                    <span style={{ color: '#4ade80', fontWeight: 700 }}>Tax Benefit: {c.tax}</span>
                    <span style={{ color: 'rgba(255,255,255,0.55)' }}>🌳 {c.trees} trees</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  <button onClick={() => showToast({ message: `Downloading ${c.year} certificate...`, type: 'info' })} style={{ padding: '9px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.82rem', color: '#000', background: 'linear-gradient(135deg,#22c55e,#4ade80)', border: 'none', cursor: 'pointer' }}>⬇️ PDF</button>
                  <button onClick={() => showToast({ message: `Sharing certificate...`, type: 'info' })} style={{ padding: '9px 14px', borderRadius: 10, fontWeight: 700, fontSize: '0.82rem', color: '#a78bfa', background: 'rgba(167,139,250,0.1)', border: '1px solid rgba(167,139,250,0.2)', cursor: 'pointer' }}>📤 Share</button>
                </div>
              </div>
              <div style={{ marginTop: '1.25rem', padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace' }}>
                Certificate ID: {c.id} · Valid for IT filing under Section 80G of Income Tax Act, 1961
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </DashboardShell>
  );
}
