'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';

const notifications = [
  { id: 1, text: 'New donation of ₹2,500 received', time: '2m ago', type: 'donation', read: false },
  { id: 2, text: 'Tree #TRE-0892 marked as Healthy', time: '14m ago', type: 'tree', read: false },
  { id: 3, text: 'Volunteer Aarav completed 3 tasks', time: '1h ago', type: 'task', read: true },
  { id: 4, text: 'New feedback submitted (⭐ 5)', time: '3h ago', type: 'feedback', read: true },
];

const typeColors = { donation: '#f59e0b', tree: '#22c55e', task: '#3b82f6', feedback: '#a78bfa' };

export default function Topbar({ sidebarWidth, pageTitle, breadcrumbs = [], isMobile, onMobileToggle }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  const closeAll = () => { setNotifOpen(false); setProfileOpen(false); };

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, right: 0, zIndex: 40,
        left: sidebarWidth,
        height: 64,
        background: 'rgba(4,13,7,0.97)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(34,197,94,0.08)',
        display: 'flex', alignItems: 'center',
        padding: '0 clamp(12px,3vw,24px)',
        gap: '0.75rem',
        transition: 'left 0.3s ease',
      }}>

        {/* Mobile hamburger */}
        {isMobile && (
          <button
            onClick={onMobileToggle}
            style={{
              width: 38, height: 38, borderRadius: 10, cursor: 'pointer',
              background: 'rgba(34,197,94,0.06)',
              border: '1px solid rgba(34,197,94,0.12)',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: 5, flexShrink: 0,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span key={i} style={{ width: 16, height: 1.5, background: '#fff', borderRadius: 9, display: 'block' }} />
            ))}
          </button>
        )}

        {/* Title */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {breadcrumbs.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 1 }}>
              {breadcrumbs.map((crumb, i) => (
                <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  {i > 0 && <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.65rem' }}>/</span>}
                  <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.04em' }}>{crumb}</span>
                </span>
              ))}
            </div>
          )}
          <h2 style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 'clamp(0.9rem, 2.5vw, 1.15rem)',
            fontWeight: 700, margin: 0, color: '#fff',
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{pageTitle}</h2>
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>

          {/* Search — hidden on small screens */}
          <div className="topbar-search" style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '7px 12px', borderRadius: 10,
            background: 'rgba(34,197,94,0.05)',
            border: '1px solid rgba(34,197,94,0.10)',
          }}>
            <span style={{ fontSize: 13, opacity: 0.4 }}>🔍</span>
            <input
              placeholder="Search..."
              style={{
                background: 'none', border: 'none', outline: 'none',
                color: '#fff', fontSize: '0.8rem', width: 110,
              }}
            />
          </div>

          {/* Notifications */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
              style={{
                width: 38, height: 38, borderRadius: 10, cursor: 'pointer',
                background: 'rgba(34,197,94,0.06)',
                border: '1px solid rgba(34,197,94,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, position: 'relative',
              }}
            >
              🔔
              {unread > 0 && (
                <span style={{
                  position: 'absolute', top: 7, right: 7,
                  width: 8, height: 8, borderRadius: '50%',
                  background: '#f59e0b', boxShadow: '0 0 6px rgba(245,158,11,0.8)',
                }} />
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  style={{
                    position: 'absolute', top: 46, right: 0,
                    width: 'min(320px, calc(100vw - 32px))',
                    background: '#071209', border: '1px solid rgba(34,197,94,0.12)',
                    borderRadius: 16, overflow: 'hidden',
                    boxShadow: '0 16px 48px rgba(0,0,0,0.5)', zIndex: 200,
                  }}
                >
                  <div style={{ padding: '14px 16px', borderBottom: '1px solid rgba(34,197,94,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#fff' }}>Notifications</span>
                    {unread > 0 && <span style={{ fontSize: '0.65rem', fontWeight: 700, background: 'rgba(245,158,11,0.15)', color: '#f59e0b', padding: '2px 8px', borderRadius: 9999 }}>{unread} new</span>}
                  </div>
                  {notifications.map((n) => (
                    <div key={n.id} style={{
                      padding: '12px 16px', display: 'flex', gap: 12, alignItems: 'flex-start',
                      borderBottom: '1px solid rgba(34,197,94,0.05)',
                      background: n.read ? 'transparent' : 'rgba(34,197,94,0.03)',
                      cursor: 'pointer', transition: 'background 0.2s',
                    }}
                      onMouseOver={(e) => e.currentTarget.style.background = 'rgba(34,197,94,0.06)'}
                      onMouseOut={(e) => e.currentTarget.style.background = n.read ? 'transparent' : 'rgba(34,197,94,0.03)'}
                    >
                      <div style={{ width: 8, height: 8, borderRadius: '50%', marginTop: 5, flexShrink: 0, background: typeColors[n.type], opacity: n.read ? 0.3 : 1 }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: 0, fontSize: '0.78rem', color: n.read ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.85)', lineHeight: 1.4 }}>{n.text}</p>
                        <p style={{ margin: '3px 0 0', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>{n.time}</p>
                      </div>
                    </div>
                  ))}
                  <div style={{ padding: '10px 16px', textAlign: 'center' }}>
                    <Link href="/dashboard/super-admin/notifications" onClick={closeAll}>
                      <button style={{ fontSize: '0.75rem', color: '#4ade80', background: 'none', border: 'none', cursor: 'pointer' }}>View all →</button>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '5px 10px 5px 5px', borderRadius: 10, cursor: 'pointer',
                background: 'rgba(34,197,94,0.06)',
                border: '1px solid rgba(34,197,94,0.12)',
              }}
            >
              <div style={{
                width: 30, height: 30, borderRadius: 8,
                background: 'linear-gradient(135deg,#f59e0b,#fbbf24)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.65rem', fontWeight: 800, color: '#000',
              }}>SA</div>
              <span className="topbar-name" style={{ fontSize: '0.78rem', fontWeight: 600, color: '#fff' }}>Admin</span>
              <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)' }}>▼</span>
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  style={{
                    position: 'absolute', top: 46, right: 0, width: 200,
                    background: '#071209', border: '1px solid rgba(34,197,94,0.12)',
                    borderRadius: 14, overflow: 'hidden',
                    boxShadow: '0 16px 48px rgba(0,0,0,0.5)', zIndex: 200,
                  }}
                >
                  <div style={{ padding: '14px 16px', borderBottom: '1px solid rgba(34,197,94,0.08)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#fff' }}>Super Admin</div>
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>admin@gtp.in</div>
                  </div>
                  {[['👤', 'Profile'], ['⚙️', 'Settings'], ['🔑', 'Change Password']].map(([icon, label]) => (
                    <div key={label} style={{
                      padding: '10px 16px', display: 'flex', gap: 10, alignItems: 'center',
                      cursor: 'pointer', fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)',
                      transition: 'background 0.2s',
                    }}
                      onMouseOver={(e) => e.currentTarget.style.background = 'rgba(34,197,94,0.08)'}
                      onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <span>{icon}</span> {label}
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid rgba(34,197,94,0.08)' }}>
                    <Link href="/login" onClick={closeAll}>
                      <div style={{
                        padding: '10px 16px', display: 'flex', gap: 10, alignItems: 'center',
                        cursor: 'pointer', fontSize: '0.82rem', color: '#f87171',
                        transition: 'background 0.2s',
                      }}
                        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(248,113,113,0.08)'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        <span>🚪</span> Sign Out
                      </div>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <style>{`
        @media (max-width: 640px) {
          .topbar-search { display: none !important; }
          .topbar-name { display: none !important; }
        }
      `}</style>
    </>
  );
}
