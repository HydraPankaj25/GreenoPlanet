'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { showToast } from '@/components/dashboard/Toast';
import { FormField, Input, Select, Textarea } from '@/components/dashboard/Modal';

const INIT = {
  firstName: 'Priya',
  lastName:  'Sharma',
  email:     'priya@gtp.in',
  phone:     '+91 98765 43210',
  city:      'Mumbai',
  state:     'Maharashtra',
  pincode:   '400001',
  bio:       'Passionate about green India. Planting trees for my daughter\'s future. 🌿',
  panCard:   'ABCDE1234F',
  aadhar:    '•••• •••• 9876',
  emailNotif: true,
  smsNotif:   true,
  pushNotif:  false,
  newsletter: true,
};

function ToggleSwitch({ value, onChange }) {
  return (
    <div onClick={onChange} style={{
      width: 44, height: 24, borderRadius: 12, background: value ? '#22c55e' : 'rgba(255,255,255,0.12)',
      position: 'relative', cursor: 'pointer', transition: 'background 0.3s', flexShrink: 0,
    }}>
      <div style={{ position: 'absolute', width: 18, height: 18, borderRadius: '50%', background: '#fff', top: 3, left: value ? 23 : 3, transition: 'left 0.3s', boxShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
    </div>
  );
}

const INDIAN_STATES = ['Andhra Pradesh','Assam','Bihar','Delhi','Goa','Gujarat','Haryana','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','West Bengal'];

const tabs = [
  { id: 'profile',  label: '👤 Profile',        icon: '👤' },
  { id: 'kyc',      label: '📋 KYC / Tax',       icon: '📋' },
  { id: 'notif',    label: '🔔 Notifications',   icon: '🔔' },
  { id: 'security', label: '🔐 Security',         icon: '🔐' },
];

const optStyle = { background: '#071209' };

export default function DonorProfilePage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [form, setForm]           = useState(INIT);
  const [avatarEmoji, setAvatar]  = useState('🌿');
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd]         = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [showNewPwd, setShowNewPwd] = useState(false);

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const toggle = (k) => set(k, !form[k]);

  const saveProfile = () => showToast({ message: '✅ Profile updated successfully!', type: 'success' });
  const saveKyc     = () => showToast({ message: '✅ KYC details saved!', type: 'success' });
  const saveNotif   = () => showToast({ message: '✅ Notification preferences saved!', type: 'success' });
  const changePwd   = () => {
    if (!currentPwd) { showToast({ message: 'Enter your current password.', type: 'error' }); return; }
    if (newPwd.length < 8) { showToast({ message: 'Password must be at least 8 characters.', type: 'error' }); return; }
    if (newPwd !== confirmPwd) { showToast({ message: 'Passwords do not match.', type: 'error' }); return; }
    showToast({ message: '🔐 Password changed successfully!', type: 'success' });
    setCurrentPwd(''); setNewPwd(''); setConfirmPwd('');
  };

  const fullName  = `${form.firstName} ${form.lastName}`;
  const initials  = `${form.firstName[0]}${form.lastName[0]}`;
  const joinedAgo = '3 months ago';

  return (
    <DashboardShell role="donor" pageTitle="My Profile" breadcrumbs={['Dashboard', 'Donor', 'Profile']}>

      {/* Profile Header Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{
          borderRadius: 20, marginBottom: '1.5rem', overflow: 'hidden',
          background: '#071209', border: '1px solid rgba(34,197,94,0.12)',
        }}>
          {/* Cover */}
          <div style={{
            height: 120,
            background: 'linear-gradient(135deg,rgba(34,197,94,0.25) 0%,rgba(132,204,22,0.12) 50%,rgba(245,158,11,0.08) 100%)',
            position: 'relative',
          }}>
            {/* decorative dots */}
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{ position: 'absolute', borderRadius: '50%', background: 'rgba(74,222,128,0.08)', width: 60 + i * 20, height: 60 + i * 20, top: -30 + i * 5, right: 40 + i * 60 }} />
            ))}
          </div>

          <div style={{ padding: '0 1.75rem 1.75rem', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 20, marginTop: -44 }}>
            {/* Avatar */}
            <div style={{ position: 'relative' }}>
              <div style={{
                width: 88, height: 88, borderRadius: 22,
                background: 'linear-gradient(135deg,#1a4731,#0d3321)',
                border: '4px solid #071209',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 36, boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                cursor: 'pointer',
              }}
                onClick={() => {
                  const emojis = ['🌿','🌳','🌱','🍃','🌸','🌻','💚','🌍'];
                  setAvatar(emojis[(emojis.indexOf(avatarEmoji) + 1) % emojis.length]);
                }}
                title="Click to change avatar"
              >
                {avatarEmoji}
              </div>
              <div style={{ position: 'absolute', bottom: 0, right: 0, width: 26, height: 26, borderRadius: '50%', background: '#22c55e', border: '2px solid #071209', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, cursor: 'pointer' }}>✏️</div>
            </div>

            {/* Name & badges */}
            <div style={{ flex: 1, minWidth: 200, paddingTop: 50 }}>
              <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.35rem', color: '#fff', letterSpacing: '-0.01em' }}>{fullName}</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginTop: 3 }}>{form.email} · {form.city}, {form.state}</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '3px 10px', borderRadius: 9999, background: 'rgba(167,139,250,0.15)', color: '#a78bfa' }}>💰 Donor</span>
                <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '3px 10px', borderRadius: 9999, background: 'rgba(34,197,94,0.12)', color: '#4ade80' }}>🌳 5 Trees Funded</span>
                <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '3px 10px', borderRadius: 9999, background: 'rgba(245,158,11,0.12)', color: '#f59e0b' }}>⭐ Verified Donor</span>
              </div>
            </div>

            {/* Quick stats */}
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              {[
                ['₹17,500', 'Total Donated'],
                ['5', 'Trees Funded'],
                ['105 kg', 'CO₂ Offset'],
              ].map(([v, l]) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.2rem', color: '#fff' }}>{v}</div>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs + Content */}
      <div style={{ display: 'grid', gridTemplateColumns: 'clamp(160px,22vw,220px) 1fr', gap: '1.25rem', alignItems: 'start' }}>

        {/* Tab sidebar */}
        <div style={{ background: '#071209', border: '1px solid rgba(34,197,94,0.10)', borderRadius: 16, overflow: 'hidden', position: 'sticky', top: 80 }}>
          {tabs.map((tab) => (
            <div key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '13px 18px', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
              background: activeTab === tab.id ? 'rgba(34,197,94,0.10)' : 'transparent',
              borderLeft: `3px solid ${activeTab === tab.id ? '#22c55e' : 'transparent'}`,
              color: activeTab === tab.id ? '#4ade80' : 'rgba(255,255,255,0.55)',
              fontWeight: activeTab === tab.id ? 700 : 500, fontSize: '0.85rem',
              transition: 'all 0.2s',
            }}
              onMouseOver={(e) => { if (activeTab !== tab.id) e.currentTarget.style.background = 'rgba(34,197,94,0.04)'; }}
              onMouseOut={(e) => { if (activeTab !== tab.id) e.currentTarget.style.background = 'transparent'; }}
            >
              <span>{tab.icon}</span> {tab.label.slice(3)}
            </div>
          ))}
        </div>

        {/* Tab content */}
        <motion.div key={activeTab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22 }}>

          {/* ── PROFILE ── */}
          {activeTab === 'profile' && (
            <div style={{ background: '#071209', border: '1px solid rgba(34,197,94,0.10)', borderRadius: 18, padding: '1.75rem' }}>
              <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '1.25rem' }}>👤 Personal Information</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))', gap: 14 }}>
                <FormField label="First Name" required>
                  <Input value={form.firstName} onChange={(e) => set('firstName', e.target.value)} placeholder="First Name" />
                </FormField>
                <FormField label="Last Name" required>
                  <Input value={form.lastName}  onChange={(e) => set('lastName', e.target.value)}  placeholder="Last Name" />
                </FormField>
                <FormField label="Email Address" required>
                  <Input type="email" value={form.email}  onChange={(e) => set('email', e.target.value)}  placeholder="you@email.com" />
                </FormField>
                <FormField label="Phone Number">
                  <Input type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+91 XXXXX XXXXX" />
                </FormField>
                <FormField label="City">
                  <Input value={form.city} onChange={(e) => set('city', e.target.value)} placeholder="City" />
                </FormField>
                <FormField label="State">
                  <Select value={form.state} onChange={(e) => set('state', e.target.value)}>
                    {INDIAN_STATES.map((s) => <option key={s} value={s} style={optStyle}>{s}</option>)}
                  </Select>
                </FormField>
                <FormField label="PIN Code">
                  <Input value={form.pincode} onChange={(e) => set('pincode', e.target.value)} placeholder="400001" />
                </FormField>
              </div>
              <div style={{ marginTop: 14 }}>
                <FormField label="Bio">
                  <Textarea value={form.bio} onChange={(e) => set('bio', e.target.value)} placeholder="Tell us about yourself..." rows={3} />
                </FormField>
              </div>
              <button onClick={saveProfile} style={{ marginTop: '1.25rem', padding: '11px 28px', borderRadius: 12, fontWeight: 700, fontSize: '0.9rem', color: '#000', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#22c55e,#4ade80)', boxShadow: '0 4px 16px rgba(34,197,94,0.3)', fontFamily: "'Inter',sans-serif" }}>
                💾 Save Profile
              </button>
            </div>
          )}

          {/* ── KYC ── */}
          {activeTab === 'kyc' && (
            <div style={{ background: '#071209', border: '1px solid rgba(34,197,94,0.10)', borderRadius: 18, padding: '1.75rem' }}>
              <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: 6 }}>📋 KYC & Tax Information</div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                Your KYC details are used to generate <strong style={{ color: '#fff' }}>80G tax exemption certificates</strong>. All data is encrypted and stored securely.
              </div>

              <div style={{ padding: '12px 16px', borderRadius: 12, marginBottom: '1.25rem', background: 'rgba(34,197,94,0.07)', border: '1px solid rgba(34,197,94,0.15)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 18 }}>✅</span>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#4ade80' }}>KYC Verified</div>
                  <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.45)' }}>Your account is verified — eligible for 80G receipts</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 14 }}>
                <FormField label="PAN Card Number" required>
                  <Input value={form.panCard} onChange={(e) => set('panCard', e.target.value.toUpperCase())} placeholder="ABCDE1234F" style={{ fontFamily: 'monospace', letterSpacing: '0.1em' }} />
                </FormField>
                <FormField label="Aadhaar (last 4 digits visible)">
                  <Input value={form.aadhar} disabled style={{ opacity: 0.6, fontFamily: 'monospace' }} />
                </FormField>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em', marginBottom: 12 }}>DOWNLOAD TAX CERTIFICATES</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { year: 'FY 2023-24', donations: '₹17,500', status: 'available' },
                    { year: 'FY 2022-23', donations: '₹8,000',  status: 'available' },
                  ].map((cert) => (
                    <div key={cert.year} style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(34,197,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                      <div>
                        <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.88rem' }}>🎖️ {cert.year} Certificate</div>
                        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>Total Donations: {cert.donations}</div>
                      </div>
                      <button onClick={() => showToast({ message: `Downloading ${cert.year} certificate...`, type: 'info' })} style={{ padding: '7px 16px', borderRadius: 9, fontWeight: 700, fontSize: '0.75rem', color: '#000', background: 'linear-gradient(135deg,#22c55e,#4ade80)', border: 'none', cursor: 'pointer' }}>⬇️ Download PDF</button>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={saveKyc} style={{ marginTop: '1.5rem', padding: '11px 28px', borderRadius: 12, fontWeight: 700, fontSize: '0.9rem', color: '#000', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#22c55e,#4ade80)', fontFamily: "'Inter',sans-serif" }}>
                💾 Save KYC Details
              </button>
            </div>
          )}

          {/* ── NOTIFICATIONS ── */}
          {activeTab === 'notif' && (
            <div style={{ background: '#071209', border: '1px solid rgba(34,197,94,0.10)', borderRadius: 18, padding: '1.75rem' }}>
              <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '1.25rem' }}>🔔 Notification Preferences</div>
              {[
                { k: 'emailNotif', icon: '📧', l: 'Email Notifications',    d: 'Growth updates, donation receipts, alerts' },
                { k: 'smsNotif',   icon: '📱', l: 'SMS Notifications',       d: 'Critical alerts and payment confirmations' },
                { k: 'pushNotif',  icon: '🔔', l: 'Push Notifications',      d: 'Browser push notifications' },
                { k: 'newsletter', icon: '📰', l: 'Monthly Newsletter',       d: 'Platform updates and impact reports' },
              ].map((n) => (
                <div key={n.k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid rgba(34,197,94,0.06)', gap: 16 }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ fontSize: 20 }}>{n.icon}</span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.88rem' }}>{n.l}</div>
                      <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{n.d}</div>
                    </div>
                  </div>
                  <ToggleSwitch value={form[n.k]} onChange={() => toggle(n.k)} />
                </div>
              ))}
              <button onClick={saveNotif} style={{ marginTop: '1.5rem', padding: '11px 28px', borderRadius: 12, fontWeight: 700, fontSize: '0.9rem', color: '#000', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#22c55e,#4ade80)', fontFamily: "'Inter',sans-serif" }}>
                💾 Save Preferences
              </button>
            </div>
          )}

          {/* ── SECURITY ── */}
          {activeTab === 'security' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Change Password */}
              <div style={{ background: '#071209', border: '1px solid rgba(34,197,94,0.10)', borderRadius: 18, padding: '1.75rem' }}>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '1.25rem' }}>🔐 Change Password</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 400 }}>
                  <FormField label="Current Password" required>
                    <Input type="password" value={currentPwd} onChange={(e) => setCurrentPwd(e.target.value)} placeholder="••••••••" />
                  </FormField>
                  <FormField label="New Password" required>
                    <div style={{ position: 'relative' }}>
                      <Input type={showNewPwd ? 'text' : 'password'} value={newPwd} onChange={(e) => setNewPwd(e.target.value)} placeholder="Min. 8 characters" style={{ paddingRight: 44 }} />
                      <button type="button" onClick={() => setShowNewPwd(!showNewPwd)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>
                        {showNewPwd ? '🙈' : '👁️'}
                      </button>
                    </div>
                  </FormField>
                  <FormField label="Confirm New Password" required>
                    <Input type="password" value={confirmPwd} onChange={(e) => setConfirmPwd(e.target.value)} placeholder="Repeat new password" />
                  </FormField>
                  {newPwd && (
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                      {[4,8,12].map((len) => (
                        <div key={len} style={{ flex: 1, height: 3, borderRadius: 2, background: newPwd.length >= len ? (newPwd.length >= 12 ? '#22c55e' : newPwd.length >= 8 ? '#f59e0b' : '#f87171') : 'rgba(255,255,255,0.1)' }} />
                      ))}
                      <span style={{ fontSize: '0.65rem', color: newPwd.length >= 12 ? '#22c55e' : newPwd.length >= 8 ? '#f59e0b' : '#f87171', marginLeft: 6, whiteSpace: 'nowrap' }}>
                        {newPwd.length >= 12 ? 'Strong' : newPwd.length >= 8 ? 'Good' : 'Weak'}
                      </span>
                    </div>
                  )}
                </div>
                <button onClick={changePwd} style={{ marginTop: '1.25rem', padding: '11px 28px', borderRadius: 12, fontWeight: 700, fontSize: '0.9rem', color: '#000', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#22c55e,#4ade80)', fontFamily: "'Inter',sans-serif" }}>
                  🔐 Update Password
                </button>
              </div>

              {/* Account Actions */}
              <div style={{ background: '#071209', border: '1px solid rgba(248,113,113,0.15)', borderRadius: 18, padding: '1.75rem' }}>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '1rem' }}>⚠️ Danger Zone</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button onClick={() => showToast({ message: 'Logged out from all devices.', type: 'info' })} style={{ padding: '9px 20px', borderRadius: 10, fontWeight: 600, fontSize: '0.82rem', color: '#f59e0b', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', cursor: 'pointer' }}>
                    🚪 Log out all devices
                  </button>
                  <button onClick={() => showToast({ message: 'Account deletion request submitted. Our team will contact you.', type: 'warning' })} style={{ padding: '9px 20px', borderRadius: 10, fontWeight: 600, fontSize: '0.82rem', color: '#f87171', background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)', cursor: 'pointer' }}>
                    🗑️ Delete Account
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </DashboardShell>
  );
}
