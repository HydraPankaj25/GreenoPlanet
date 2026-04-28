'use client';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

export default function VolunteerSettingsPage() {
  return (
    <DashboardShell role="volunteer" pageTitle="Settings" breadcrumbs={['Dashboard', 'Volunteer', 'Settings']}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ maxWidth: 640 }}>
          <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.2rem,3vw,1.5rem)', color: '#fff', margin: '0 0 1.5rem' }}>⚙️ Settings</h2>

          {/* Notifications */}
          <div style={{ borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.12)', padding: '1.5rem', marginBottom: '1rem' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff', marginBottom: '1.25rem' }}>🔔 Notifications</div>
            {[
              ['Task Reminders', 'Get reminded 1 day before a task is due', true],
              ['Growth Updates', 'Notifications when tree height is updated', true],
              ['Campaign News', 'Updates about campaigns you are part of', false],
              ['Badge Alerts',  'Notify when you earn a new badge or level up', true],
            ].map(([title, desc, on]) => (
              <div key={title} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(34,197,94,0.06)' }}>
                <div>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.85rem' }}>{title}</div>
                  <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{desc}</div>
                </div>
                <div style={{ width: 42, height: 24, borderRadius: 12, background: on ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.08)', border: `1px solid ${on ? 'rgba(34,197,94,0.4)' : 'rgba(255,255,255,0.12)'}`, cursor: 'pointer', position: 'relative', flexShrink: 0 }}>
                  <div style={{ position: 'absolute', top: 3, left: on ? 20 : 3, width: 16, height: 16, borderRadius: '50%', background: on ? '#4ade80' : 'rgba(255,255,255,0.3)', transition: 'left 0.2s, background 0.2s' }} />
                </div>
              </div>
            ))}
          </div>

          {/* Preferences */}
          <div style={{ borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.12)', padding: '1.5rem', marginBottom: '1rem' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff', marginBottom: '1rem' }}>🌐 Preferences</div>
            {[['Preferred Region', 'Jaipur, Rajasthan'], ['Language', 'English']].map(([lbl, val]) => (
              <div key={lbl} style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '0.68rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', display: 'block', marginBottom: 6 }}>{lbl.toUpperCase()}</label>
                <input defaultValue={val} style={{ width: '100%', padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(34,197,94,0.15)', color: '#fff', fontSize: '0.85rem', outline: 'none', boxSizing: 'border-box' }} />
              </div>
            ))}
          </div>

          {/* Danger Zone */}
          <div style={{ borderRadius: 16, background: '#0f0707', border: '1px solid rgba(248,113,113,0.15)', padding: '1.5rem' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#f87171', marginBottom: '1rem' }}>⚠️ Danger Zone</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)' }}>Permanently delete your volunteer account and all data.</div>
              <button style={{ padding: '9px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.8rem', background: 'rgba(248,113,113,0.1)', color: '#f87171', border: '1px solid rgba(248,113,113,0.25)', cursor: 'pointer' }}>Delete Account</button>
            </div>
          </div>
        </div>
      </motion.div>
    </DashboardShell>
  );
}
