'use client';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

export default function StaffSettingsPage() {
  return (
    <DashboardShell role="staff" pageTitle="Settings" breadcrumbs={['Dashboard', 'Staff', 'Settings']}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ maxWidth: 640 }}>
          <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.2rem,3vw,1.5rem)', color: '#fff', margin: '0 0 1.5rem' }}>⚙️ Settings</h2>

          {/* Notifications */}
          <div style={{ borderRadius: 16, background: '#071209', border: '1px solid rgba(59,130,246,0.15)', padding: '1.5rem', marginBottom: '1rem' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff', marginBottom: '1.25rem' }}>🔔 Staff Notifications</div>
            {[
              ['Volunteer Alerts',   'Get notified when a volunteer marks a task overdue', true],
              ['Task Unassigned',    'Alert when tasks have no assigned volunteer',         true],
              ['Campaign Updates',   'Updates about campaign milestones and targets',        true],
              ['Daily Report',       'Receive a daily summary of all activities',            false],
            ].map(([title, desc, on]) => (
              <div key={title} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(34,197,94,0.06)' }}>
                <div>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.85rem' }}>{title}</div>
                  <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{desc}</div>
                </div>
                <div style={{ width: 42, height: 24, borderRadius: 12, background: on ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.08)', border: `1px solid ${on ? 'rgba(59,130,246,0.4)' : 'rgba(255,255,255,0.12)'}`, cursor: 'pointer', position: 'relative', flexShrink: 0 }}>
                  <div style={{ position: 'absolute', top: 3, left: on ? 20 : 3, width: 16, height: 16, borderRadius: '50%', background: on ? '#60a5fa' : 'rgba(255,255,255,0.3)', transition: 'left 0.2s' }} />
                </div>
              </div>
            ))}
          </div>

          {/* Region */}
          <div style={{ borderRadius: 16, background: '#071209', border: '1px solid rgba(59,130,246,0.15)', padding: '1.5rem', marginBottom: '1rem' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#fff', marginBottom: '1rem' }}>🗺️ Region Settings</div>
            {[['Managed Zone', 'Rajasthan Zone'], ['Default Language', 'English'], ['Timezone', 'IST (UTC +5:30)']].map(([lbl, val]) => (
              <div key={lbl} style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '0.68rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', display: 'block', marginBottom: 6 }}>{lbl.toUpperCase()}</label>
                <input defaultValue={val} style={{ width: '100%', padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(59,130,246,0.2)', color: '#fff', fontSize: '0.85rem', outline: 'none', boxSizing: 'border-box' }} />
              </div>
            ))}
            <button style={{ padding: '10px 22px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', background: 'linear-gradient(135deg,#3b82f6,#60a5fa)', color: '#fff', border: 'none', cursor: 'pointer' }}>Save Settings</button>
          </div>

          {/* Danger */}
          <div style={{ borderRadius: 16, background: '#0f0707', border: '1px solid rgba(248,113,113,0.15)', padding: '1.5rem' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '0.95rem', color: '#f87171', marginBottom: '1rem' }}>⚠️ Danger Zone</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)' }}>Permanently delete your staff account and all managed data.</div>
              <button style={{ padding: '9px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.8rem', background: 'rgba(248,113,113,0.1)', color: '#f87171', border: '1px solid rgba(248,113,113,0.25)', cursor: 'pointer' }}>Delete Account</button>
            </div>
          </div>
        </div>
      </motion.div>
    </DashboardShell>
  );
}
