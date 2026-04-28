'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';

const banners = [
  { id: 1, title: 'Monsoon Plantation Drive 2025', subtitle: 'Plant 10,000 trees this season', cta: 'Donate Now', active: true,  img: '🌧️' },
  { id: 2, title: 'Corporate CSR Programme',       subtitle: 'Partner with us for green goals',cta: 'Learn More', active: true,  img: '🏢' },
  { id: 3, title: 'Volunteer Weekend Camp',         subtitle: 'Join us in the field this June', cta: 'Register',    active: false, img: '⛺' },
];

const sections = [
  { id: 'hero',        label: 'Hero Section',       icon: '🏠', fields: ['Headline', 'Sub-headline', 'CTA Button Text', 'Background Image'] },
  { id: 'about',       label: 'About Section',      icon: 'ℹ️', fields: ['Heading', 'Description', 'Mission Statement', 'Vision Text'] },
  { id: 'stats',       label: 'Stats Section',      icon: '📊', fields: ['Trees Planted', 'Total Donors', 'Volunteers', 'States Covered'] },
  { id: 'hiw',         label: 'How It Works',       icon: '⚙️', fields: ['Step 1 Title', 'Step 2 Title', 'Step 3 Title', 'Step 4 Title'] },
  { id: 'campaigns',   label: 'Campaigns Section',  icon: '📣', fields: ['Section Heading', 'Subheading', 'CTA Button'] },
  { id: 'testimonials',label: 'Testimonials',       icon: '💬', fields: ['Section Heading', 'Background Style'] },
  { id: 'footer',      label: 'Footer',             icon: '🔗', fields: ['Copyright Text', 'Social Links', 'Newsletter Placeholder'] },
];

export default function CmsPage() {
  const [activeTab, setActiveTab] = useState('banners');
  const [selectedSection, setSelectedSection] = useState(null);
  const [editBanner, setEditBanner] = useState(null);

  const tabs = [
    { id: 'banners',  label: '🖼️ Banners' },
    { id: 'sections', label: '📐 Page Sections' },
    { id: 'meta',     label: '🏷️ SEO & Meta' },
  ];

  return (
    <DashboardShell
      role="super-admin"
      pageTitle="CMS & Content Management"
      breadcrumbs={['Dashboard', 'Super Admin', 'CMS']}
    >
      {/* Info banner */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} style={{
        padding: '1rem 1.5rem', borderRadius: 14, marginBottom: '1.5rem',
        background: 'rgba(59,130,246,0.07)', border: '1px solid rgba(59,130,246,0.18)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <span style={{ fontSize: 20 }}>ℹ️</span>
        <p style={{ margin: 0, fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>
          Changes made here will update the <strong style={{ color: '#fff' }}>live public website</strong> immediately. Preview before publishing.
        </p>
      </motion.div>

      {/* Tabs */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          {tabs.map((tab) => (
            <button key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '9px 20px', borderRadius: 10, fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer',
                border: '1px solid',
                borderColor: activeTab === tab.id ? 'rgba(34,197,94,0.35)' : 'rgba(34,197,94,0.1)',
                background: activeTab === tab.id ? 'rgba(34,197,94,0.12)' : 'rgba(34,197,94,0.04)',
                color: activeTab === tab.id ? '#4ade80' : 'rgba(255,255,255,0.5)',
                transition: 'all 0.2s',
              }}>
              {tab.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* ── BANNERS TAB ─────────────────────────────────── */}
      {activeTab === 'banners' && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.45)' }}>
              {banners.filter((b) => b.active).length} active banners
            </div>
            <button style={{
              padding: '8px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.82rem',
              color: '#000', border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg,#22c55e,#4ade80)',
            }}>+ New Banner</button>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            {banners.map((b) => (
              <div key={b.id} style={{
                padding: '1.25rem 1.5rem', borderRadius: 16, background: '#071209',
                border: `1px solid ${b.active ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.06)'}`,
                display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem',
                transition: 'border-color 0.2s',
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 14, flexShrink: 0,
                  background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
                }}>{b.img}</div>
                <div style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem', marginBottom: 3 }}>{b.title}</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)' }}>{b.subtitle}</div>
                  <div style={{ marginTop: 6 }}>
                    <span style={{
                      fontSize: '0.65rem', fontWeight: 700, padding: '2px 8px', borderRadius: 9999,
                      background: b.active ? 'rgba(34,197,94,0.12)' : 'rgba(148,163,184,0.12)',
                      color: b.active ? '#4ade80' : '#94a3b8',
                    }}>● {b.active ? 'Live' : 'Inactive'}</span>
                    <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)', marginLeft: 10 }}>CTA: {b.cta}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  <button style={{
                    padding: '7px 16px', borderRadius: 9, fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer',
                    background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)', color: '#3b82f6',
                  }}>✏️ Edit</button>
                  <button style={{
                    padding: '7px 14px', borderRadius: 9, fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer',
                    background: b.active ? 'rgba(248,113,113,0.1)' : 'rgba(34,197,94,0.1)',
                    border: `1px solid ${b.active ? 'rgba(248,113,113,0.25)' : 'rgba(34,197,94,0.25)'}`,
                    color: b.active ? '#f87171' : '#4ade80',
                  }}>{b.active ? 'Deactivate' : 'Activate'}</button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* ── SECTIONS TAB ────────────────────────────────── */}
      {activeTab === 'sections' && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '1rem' }}>
            {/* Section list */}
            <div style={{ borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', overflow: 'hidden' }}>
              {sections.map((s) => (
                <div key={s.id}
                  onClick={() => setSelectedSection(s)}
                  style={{
                    padding: '13px 16px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
                    borderBottom: '1px solid rgba(34,197,94,0.05)',
                    background: selectedSection?.id === s.id ? 'rgba(34,197,94,0.08)' : 'transparent',
                    borderLeft: selectedSection?.id === s.id ? '3px solid #22c55e' : '3px solid transparent',
                    transition: 'all 0.2s',
                  }}
                  onMouseOver={(e) => { if (selectedSection?.id !== s.id) e.currentTarget.style.background = 'rgba(34,197,94,0.04)'; }}
                  onMouseOut={(e) => { if (selectedSection?.id !== s.id) e.currentTarget.style.background = 'transparent'; }}
                >
                  <span style={{ fontSize: 16 }}>{s.icon}</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: selectedSection?.id === s.id ? 700 : 500, color: selectedSection?.id === s.id ? '#4ade80' : 'rgba(255,255,255,0.65)' }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Editor panel */}
            <div style={{ borderRadius: 16, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', padding: '1.5rem' }}>
              {!selectedSection ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: 300, gap: 12 }}>
                  <span style={{ fontSize: 48 }}>👈</span>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', margin: 0 }}>Select a section to edit its content</p>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff' }}>
                        {selectedSection.icon} {selectedSection.label}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', marginTop: 3 }}>
                        Edit the content fields below
                      </div>
                    </div>
                    <a href="/" target="_blank" rel="noreferrer" style={{
                      fontSize: '0.72rem', color: '#4ade80', textDecoration: 'none', fontWeight: 700,
                      padding: '5px 12px', borderRadius: 8, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)',
                    }}>👁️ Preview Live</a>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {selectedSection.fields.map((field) => (
                      <div key={field}>
                        <label style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.08em', display: 'block', marginBottom: 6 }}>
                          {field.toUpperCase()}
                        </label>
                        <input
                          type="text"
                          placeholder={`Enter ${field.toLowerCase()}…`}
                          style={{
                            width: '100%', padding: '10px 14px', borderRadius: 10, fontSize: '0.85rem',
                            color: '#fff', outline: 'none', boxSizing: 'border-box',
                            background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.12)',
                            transition: 'border-color 0.2s',
                          }}
                          onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                          onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.12)'}
                        />
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 10, marginTop: '1.5rem' }}>
                    <button style={{
                      padding: '10px 24px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem',
                      color: '#000', border: 'none', cursor: 'pointer',
                      background: 'linear-gradient(135deg,#22c55e,#4ade80)',
                      boxShadow: '0 4px 14px rgba(34,197,94,0.25)',
                    }}>💾 Save Changes</button>
                    <button style={{
                      padding: '10px 20px', borderRadius: 10, fontWeight: 600, fontSize: '0.85rem',
                      color: 'rgba(255,255,255,0.6)', cursor: 'pointer',
                      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                    }}>Discard</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* ── SEO TAB ─────────────────────────────────────── */}
      {activeTab === 'meta' && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', padding: '1.75rem' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '1.25rem' }}>
              🏷️ SEO & Meta Settings
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 14 }}>
              {[
                { label: 'Site Title', val: 'GreenOPlanet — Plant a Tree, Track Its Growth' },
                { label: 'Meta Description', val: 'Donate to plant trees across India. Track your tree with GPS, photos, and real-time updates.' },
                { label: 'OG Title', val: 'GreenOPlanet — Plant a Tree, Change the World' },
                { label: 'OG Description', val: 'Plant a tree. Track it. Change India.' },
                { label: 'Twitter Card Type', val: 'summary_large_image' },
                { label: 'Site Keywords', val: 'tree plantation, donate trees, green initiative, GPS tracking' },
              ].map((f) => (
                <div key={f.label}>
                  <label style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', display: 'block', marginBottom: 6 }}>
                    {f.label.toUpperCase()}
                  </label>
                  <input type="text" defaultValue={f.val} style={{
                    width: '100%', padding: '10px 14px', borderRadius: 10, fontSize: '0.82rem',
                    color: '#fff', background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.12)',
                    outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s',
                  }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.12)'}
                  />
                </div>
              ))}
            </div>
            <button style={{
              marginTop: '1.5rem', padding: '10px 28px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem',
              color: '#000', border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg,#22c55e,#4ade80)',
              boxShadow: '0 4px 14px rgba(34,197,94,0.25)',
            }}>💾 Save SEO Settings</button>
          </div>
        </motion.div>
      )}
    </DashboardShell>
  );
}
