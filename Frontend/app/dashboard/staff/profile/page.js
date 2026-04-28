'use client';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

export default function StaffProfilePage() {
  const staff = { name: 'Meera Sharma', email: 'meera.sharma@greenplanet.org', phone: '+91 91234 56789', region: 'Rajasthan Zone', role: 'Field Staff Manager', joined: 'December 2023', volunteers: 24, campaigns: 5 };
  return (
    <DashboardShell role="staff" pageTitle="My Profile" breadcrumbs={['Dashboard', 'Staff', 'Profile']}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: '1.25rem' }}>
          {/* Profile card */}
          <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(59,130,246,0.18)', padding: '2rem', textAlign: 'center' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#3b82f6,#60a5fa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 1rem', boxShadow: '0 0 30px rgba(59,130,246,0.3)' }}>🧑‍💼</div>
            <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.3rem', color: '#fff', margin: '0 0 4px' }}>{staff.name}</h2>
            <div style={{ fontSize: '0.75rem', color: '#60a5fa', fontWeight: 700, marginBottom: 4 }}>🧑‍💼 {staff.role}</div>
            <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1.5rem' }}>📍 {staff.region} · Joined {staff.joined}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8 }}>
              {[['👷', staff.volunteers, 'Volunteers'], ['📣', staff.campaigns, 'Campaigns']].map(([icon, v, l]) => (
                <div key={l} style={{ padding: '12px 8px', borderRadius: 12, background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}>
                  <div style={{ fontSize: 20 }}>{icon}</div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.3rem', color: '#60a5fa' }}>{v}</div>
                  <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.4)' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Edit Details */}
          <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.12)', padding: '1.5rem' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '1.25rem' }}>✏️ Staff Details</div>
            {[['Full Name', staff.name], ['Email', staff.email], ['Phone', staff.phone], ['Region', staff.region], ['Role', staff.role]].map(([lbl, val]) => (
              <div key={lbl} style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', display: 'block', marginBottom: 6 }}>{lbl.toUpperCase()}</label>
                <input defaultValue={val} style={{ width: '100%', padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(59,130,246,0.2)', color: '#fff', fontSize: '0.85rem', outline: 'none', boxSizing: 'border-box' }} />
              </div>
            ))}
            <button style={{ width: '100%', padding: '11px', borderRadius: 11, fontWeight: 700, fontSize: '0.88rem', background: 'linear-gradient(135deg,#3b82f6,#60a5fa)', color: '#fff', border: 'none', cursor: 'pointer', marginTop: 4 }}>Save Changes</button>
          </div>
        </div>
      </motion.div>
    </DashboardShell>
  );
}
