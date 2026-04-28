'use client';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

export default function VolunteerProfilePage() {
  const vol = { name: 'Aarav Kumar', email: 'aarav.kumar@email.com', phone: '+91 98765 43210', region: 'Jaipur, Rajasthan', joined: 'January 2024', badge: 'Gold Volunteer', level: 3, xp: 720, trees: 22, hours: 64, tasks: 5, rating: 4.8 };
  return (
    <DashboardShell role="volunteer" pageTitle="My Profile" breadcrumbs={['Dashboard', 'Volunteer', 'Profile']}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: '1.25rem' }}>

          {/* Profile card */}
          <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.12)', padding: '2rem', textAlign: 'center' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#22c55e,#4ade80)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 1rem', boxShadow: '0 0 30px rgba(34,197,94,0.3)' }}>👷</div>
            <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.3rem', color: '#fff', margin: '0 0 4px' }}>{vol.name}</h2>
            <div style={{ fontSize: '0.75rem', color: '#4ade80', fontWeight: 700, marginBottom: 6 }}>⭐ {vol.badge}</div>
            <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1.5rem' }}>📍 {vol.region} · Joined {vol.joined}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: '1.5rem' }}>
              {[['🌳', vol.trees, 'Trees'], ['⏱️', `${vol.hours}h`, 'Hours'], ['⭐', vol.rating, 'Rating']].map(([icon, v, l]) => (
                <div key={l} style={{ padding: '12px 8px', borderRadius: 12, background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.12)' }}>
                  <div style={{ fontSize: 18 }}>{icon}</div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.15rem', color: '#4ade80' }}>{v}</div>
                  <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.4)' }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>
                <span>⭐ Level {vol.level}</span><span>{vol.xp}/1000 XP</span>
              </div>
              <div style={{ height: 8, borderRadius: 9999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${(vol.xp / 1000) * 100}%` }} transition={{ duration: 1, ease: 'easeOut' }}
                  style={{ height: '100%', borderRadius: 9999, background: 'linear-gradient(90deg,#f59e0b,#fbbf24)' }} />
              </div>
            </div>
          </div>

          {/* Edit Details */}
          <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.12)', padding: '1.5rem' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '1.25rem' }}>✏️ Personal Details</div>
            {[['Full Name', vol.name], ['Email', vol.email], ['Phone', vol.phone], ['Region', vol.region]].map(([lbl, val]) => (
              <div key={lbl} style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', display: 'block', marginBottom: 6 }}>{lbl.toUpperCase()}</label>
                <input defaultValue={val} style={{ width: '100%', padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(34,197,94,0.15)', color: '#fff', fontSize: '0.85rem', outline: 'none', boxSizing: 'border-box' }} />
              </div>
            ))}
            <button style={{ width: '100%', padding: '11px', borderRadius: 11, fontWeight: 700, fontSize: '0.88rem', background: 'linear-gradient(135deg,#22c55e,#4ade80)', color: '#000', border: 'none', cursor: 'pointer', marginTop: 4 }}>
              Save Changes
            </button>
          </div>
        </div>
      </motion.div>
    </DashboardShell>
  );
}
