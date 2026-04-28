'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { showToast } from '@/components/dashboard/Toast';
import { FormField, Input, Select, Textarea } from '@/components/dashboard/Modal';

const settingsTabs = [
  { id: 'general',      label: '⚙️ General',      icon: '⚙️' },
  { id: 'security',     label: '🔐 Security',     icon: '🔐' },
  { id: 'notifications',label: '🔔 Notifications', icon: '🔔' },
  { id: 'payment',      label: '💳 Payment',      icon: '💳' },
  { id: 'appearance',   label: '🎨 Appearance',   icon: '🎨' },
];

const optStyle = { background: '#071209' };

function Toggle({ value, onChange }) {
  return (
    <div onClick={onChange} style={{
      width: 44, height: 24, borderRadius: 12, background: value ? '#22c55e' : 'rgba(255,255,255,0.12)',
      position: 'relative', cursor: 'pointer', transition: 'background 0.3s', flexShrink: 0,
    }}>
      <div style={{ position: 'absolute', width: 18, height: 18, borderRadius: '50%', background: '#fff', top: 3, left: value ? 23 : 3, transition: 'left 0.3s', boxShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.3)', marginBottom: '1rem', textTransform: 'uppercase' }}>{title}</div>
      <div style={{ background: '#071209', border: '1px solid rgba(34,197,94,0.10)', borderRadius: 16, overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
}

function SettingRow({ label, desc, children }) {
  return (
    <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, borderBottom: '1px solid rgba(34,197,94,0.06)', flexWrap: 'wrap' }}>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#fff', marginBottom: 2 }}>{label}</div>
        {desc && <div style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.4 }}>{desc}</div>}
      </div>
      <div style={{ flexShrink: 0 }}>{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings]   = useState({
    siteName: 'GreenOPlanet', contactEmail: 'hello@gtp.in', supportPhone: '+91 98765 43210',
    emailNotif: true, smsNotif: false, pushNotif: true,
    twoFactor: false, sessionTimeout: '30',
    gateway: 'razorpay', currency: 'INR',
    darkMode: true, primaryColor: '#22c55e',
    maintenanceMode: false,
  });

  const set = (key, val) => setSettings((p) => ({ ...p, [key]: val }));
  const toggle = (key) => set(key, !settings[key]);

  const save = () => showToast({ message: 'Settings saved successfully!', type: 'success' });

  return (
    <DashboardShell role="super-admin" pageTitle="System Settings" breadcrumbs={['Dashboard', 'Super Admin', 'Settings']}>
      <div style={{ display: 'grid', gridTemplateColumns: 'clamp(180px, 22vw, 240px) 1fr', gap: '1.25rem', alignItems: 'start' }}>
        {/* Tab list */}
        <div style={{ background: '#071209', border: '1px solid rgba(34,197,94,0.10)', borderRadius: 16, overflow: 'hidden', position: 'sticky', top: 80 }}>
          {settingsTabs.map((tab) => (
            <div key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '13px 18px', display: 'flex', alignItems: 'center', gap: 10,
              cursor: 'pointer', transition: 'all 0.2s',
              background: activeTab === tab.id ? 'rgba(34,197,94,0.1)' : 'transparent',
              borderLeft: `3px solid ${activeTab === tab.id ? '#22c55e' : 'transparent'}`,
              color: activeTab === tab.id ? '#4ade80' : 'rgba(255,255,255,0.55)',
              fontWeight: activeTab === tab.id ? 700 : 500, fontSize: '0.85rem',
            }}
              onMouseOver={(e) => { if (activeTab !== tab.id) e.currentTarget.style.background = 'rgba(34,197,94,0.04)'; }}
              onMouseOut={(e) => { if (activeTab !== tab.id) e.currentTarget.style.background = 'transparent'; }}
            >
              <span>{tab.icon}</span> {tab.label.slice(3)}
            </div>
          ))}
        </div>

        {/* Content */}
        <motion.div key={activeTab} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
          {/* ── GENERAL ── */}
          {activeTab === 'general' && (
            <>
              <Section title="Site Information">
                <SettingRow label="Site Name" desc="Displayed in the browser tab and emails">
                  <Input value={settings.siteName} onChange={(e) => set('siteName', e.target.value)} style={{ width: 200 }} />
                </SettingRow>
                <SettingRow label="Contact Email" desc="Public-facing support email">
                  <Input type="email" value={settings.contactEmail} onChange={(e) => set('contactEmail', e.target.value)} style={{ width: 200 }} />
                </SettingRow>
                <SettingRow label="Support Phone" desc="Shown on contact page">
                  <Input value={settings.supportPhone} onChange={(e) => set('supportPhone', e.target.value)} style={{ width: 200 }} />
                </SettingRow>
              </Section>
              <Section title="System">
                <SettingRow label="Maintenance Mode" desc="Take the site offline for updates">
                  <Toggle value={settings.maintenanceMode} onChange={() => toggle('maintenanceMode')} />
                </SettingRow>
              </Section>
            </>
          )}

          {/* ── SECURITY ── */}
          {activeTab === 'security' && (
            <>
              <Section title="Authentication">
                <SettingRow label="Two-Factor Authentication" desc="Require 2FA for all Admin accounts">
                  <Toggle value={settings.twoFactor} onChange={() => { toggle('twoFactor'); showToast({ message: settings.twoFactor ? '2FA disabled' : '2FA enabled!', type: settings.twoFactor ? 'warning' : 'success' }); }} />
                </SettingRow>
                <SettingRow label="Session Timeout" desc="Auto-logout after inactivity (minutes)">
                  <Select value={settings.sessionTimeout} onChange={(e) => set('sessionTimeout', e.target.value)} style={{ width: 120 }}>
                    {['15','30','60','120'].map((v) => <option key={v} value={v} style={optStyle}>{v} min</option>)}
                  </Select>
                </SettingRow>
              </Section>
              <Section title="Password Policy">
                <SettingRow label="Minimum Password Length" desc="Minimum characters required">
                  <Select style={{ width: 120 }}>
                    {['8','10','12','16'].map((v) => <option key={v} value={v} style={optStyle}>{v} characters</option>)}
                  </Select>
                </SettingRow>
                <SettingRow label="Password Expiry" desc="Force password reset periodically">
                  <Select style={{ width: 150 }}>
                    {['Never','30 days','60 days','90 days'].map((v) => <option key={v} value={v} style={optStyle}>{v}</option>)}
                  </Select>
                </SettingRow>
              </Section>
            </>
          )}

          {/* ── NOTIFICATIONS ── */}
          {activeTab === 'notifications' && (
            <Section title="Notification Channels">
              <SettingRow label="Email Notifications" desc="Send emails for donations, updates, alerts">
                <Toggle value={settings.emailNotif} onChange={() => toggle('emailNotif')} />
              </SettingRow>
              <SettingRow label="SMS Notifications" desc="Send SMS via Twilio / AWS SNS">
                <Toggle value={settings.smsNotif} onChange={() => toggle('smsNotif')} />
              </SettingRow>
              <SettingRow label="Push Notifications" desc="Browser push via Firebase FCM">
                <Toggle value={settings.pushNotif} onChange={() => toggle('pushNotif')} />
              </SettingRow>
            </Section>
          )}

          {/* ── PAYMENT ── */}
          {activeTab === 'payment' && (
            <>
              <Section title="Payment Gateway">
                <SettingRow label="Active Gateway" desc="Primary payment processor">
                  <Select value={settings.gateway} onChange={(e) => set('gateway', e.target.value)} style={{ width: 150 }}>
                    <option value="razorpay" style={optStyle}>Razorpay</option>
                    <option value="stripe" style={optStyle}>Stripe</option>
                    <option value="payu" style={optStyle}>PayU</option>
                  </Select>
                </SettingRow>
                <SettingRow label="Currency" desc="Default transaction currency">
                  <Select value={settings.currency} onChange={(e) => set('currency', e.target.value)} style={{ width: 120 }}>
                    <option value="INR" style={optStyle}>INR (₹)</option>
                    <option value="USD" style={optStyle}>USD ($)</option>
                    <option value="EUR" style={optStyle}>EUR (€)</option>
                  </Select>
                </SettingRow>
              </Section>
              <Section title="API Keys">
                <SettingRow label="Razorpay Key ID" desc="Public key from Razorpay dashboard">
                  <Input type="password" placeholder="rzp_live_••••••••" style={{ width: 220 }} />
                </SettingRow>
                <SettingRow label="Razorpay Key Secret" desc="Keep this private">
                  <Input type="password" placeholder="secret_••••••••" style={{ width: 220 }} />
                </SettingRow>
              </Section>
            </>
          )}

          {/* ── APPEARANCE ── */}
          {activeTab === 'appearance' && (
            <Section title="Theme">
              <SettingRow label="Dark Mode" desc="Use dark forest theme across the platform">
                <Toggle value={settings.darkMode} onChange={() => toggle('darkMode')} />
              </SettingRow>
              <SettingRow label="Primary Brand Color" desc="Used in buttons and accents">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input type="color" value={settings.primaryColor} onChange={(e) => set('primaryColor', e.target.value)} style={{ width: 36, height: 36, borderRadius: 8, border: 'none', cursor: 'pointer', background: 'none' }} />
                  <span style={{ fontSize: '0.8rem', color: '#fff', fontFamily: 'monospace' }}>{settings.primaryColor}</span>
                </div>
              </SettingRow>
            </Section>
          )}

          {/* Save button */}
          <div style={{ marginTop: '0.5rem' }}>
            <button onClick={save} style={{
              padding: '11px 28px', borderRadius: 12, fontWeight: 700, fontSize: '0.9rem',
              color: '#000', border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg,#22c55e,#4ade80)',
              boxShadow: '0 4px 16px rgba(34,197,94,0.3)',
              fontFamily: "'Inter',sans-serif",
            }}>
              💾 Save Settings
            </button>
          </div>
        </motion.div>
      </div>
    </DashboardShell>
  );
}
