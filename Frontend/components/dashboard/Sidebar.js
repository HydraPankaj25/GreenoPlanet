'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';

const navByRole = {
  'super-admin': [
    {
      title: 'OVERVIEW',
      items: [
        { label: 'Dashboard', href: '/dashboard/super-admin',           icon: '⬡' },
        { label: 'Analytics', href: '/dashboard/super-admin/analytics', icon: '📊' },
      ],
    },
    {
      title: 'MANAGEMENT',
      items: [
        { label: 'Users',     href: '/dashboard/super-admin/users',     icon: '👥' },
        { label: 'Trees',     href: '/dashboard/super-admin/trees',     icon: '🌳' },
        { label: 'Donations', href: '/dashboard/super-admin/donations', icon: '💰' },
        { label: 'Campaigns', href: '/dashboard/super-admin/campaigns', icon: '📣' },
        { label: 'Tasks',     href: '/dashboard/super-admin/tasks',     icon: '📋' },
      ],
    },
    {
      title: 'CONTENT',
      items: [
        { label: 'CMS / Banners', href: '/dashboard/super-admin/cms',           icon: '🖥️' },
        { label: 'Notifications', href: '/dashboard/super-admin/notifications',  icon: '🔔' },
        { label: 'Feedback',      href: '/dashboard/super-admin/feedback',       icon: '⭐' },
      ],
    },
    {
      title: 'SYSTEM',
      items: [
        { label: 'Settings', href: '/dashboard/super-admin/settings', icon: '⚙️' },
      ],
    },
  ],

  'donor': [
    {
      title: 'OVERVIEW',
      items: [
        { label: 'Dashboard',   href: '/dashboard/donor',              icon: '⬡' },
        { label: 'My Impact',   href: '/dashboard/donor/impact',       icon: '🌍' },
      ],
    },
    {
      title: 'MY PORTFOLIO',
      items: [
        { label: 'My Trees',       href: '/dashboard/donor/my-trees',   icon: '🌳' },
        { label: 'Donations',      href: '/dashboard/donor/donations',  icon: '💰' },
        { label: 'Certificates',   href: '/dashboard/donor/certificates', icon: '🎖️' },
      ],
    },
    {
      title: 'ACCOUNT',
      items: [
        { label: 'My Profile',     href: '/dashboard/donor/profile',       icon: '👤' },
        { label: 'Notifications',  href: '/dashboard/donor/notifications',  icon: '🔔' },
        { label: 'Settings',       href: '/dashboard/donor/settings',       icon: '⚙️' },
      ],
    },
  ],

  'volunteer': [
    {
      title: 'OVERVIEW',
      items: [
        { label: 'Dashboard', href: '/dashboard/volunteer',            icon: '⬡' },
      ],
    },
    {
      title: 'MY WORK',
      items: [
        { label: 'My Tasks',  href: '/dashboard/volunteer/tasks',     icon: '📋' },
        { label: 'My Trees',  href: '/dashboard/volunteer/trees',     icon: '🌳' },
      ],
    },
    {
      title: 'ACCOUNT',
      items: [
        { label: 'Profile',   href: '/dashboard/volunteer/profile',   icon: '👤' },
        { label: 'Settings',  href: '/dashboard/volunteer/settings',  icon: '⚙️' },
      ],
    },
  ],

  'staff': [
    {
      title: 'OVERVIEW',
      items: [
        { label: 'Dashboard', href: '/dashboard/staff',               icon: '⬡' },
        { label: 'Analytics', href: '/dashboard/staff/analytics',     icon: '📊' },
      ],
    },
    {
      title: 'MANAGEMENT',
      items: [
        { label: 'Volunteers', href: '/dashboard/staff/volunteers',   icon: '👷' },
        { label: 'Trees',      href: '/dashboard/staff/trees',        icon: '🌳' },
        { label: 'Tasks',      href: '/dashboard/staff/tasks',        icon: '📋' },
      ],
    },
    {
      title: 'ACCOUNT',
      items: [
        { label: 'Profile',   href: '/dashboard/staff/profile',       icon: '👤' },
        { label: 'Settings',  href: '/dashboard/staff/settings',      icon: '⚙️' },
      ],
    },
  ],
};

const roleConfig = {
  'super-admin': { label: 'Super Admin', color: '#f59e0b', badge: '🛠️' },
  'staff':        { label: 'Staff',       color: '#3b82f6', badge: '🧑‍💼' },
  'volunteer':    { label: 'Volunteer',   color: '#22c55e', badge: '👷' },
  'donor':        { label: 'Donor',       color: '#a78bfa', badge: '💰' },
};

function hexToRgb(hex) {
  if (!hex?.startsWith('#')) return '34,197,94';
  return `${parseInt(hex.slice(1,3),16)},${parseInt(hex.slice(3,5),16)},${parseInt(hex.slice(5,7),16)}`;
}

export default function Sidebar({ role = 'super-admin', collapsed, onToggle, isMobile, mobileOpen, onMobileClose }) {
  const pathname = usePathname();
  const rc = roleConfig[role] || roleConfig['super-admin'];
  const navSections = navByRole[role] || navByRole['super-admin'];

  const width = isMobile ? 280 : (collapsed ? 72 : 260);

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {isMobile && mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onMobileClose}
            style={{
              position: 'fixed', inset: 0, zIndex: 48,
              background: 'rgba(3,11,6,0.75)',
              backdropFilter: 'blur(4px)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Sidebar panel */}
      <motion.aside
        animate={{
          width: isMobile ? 280 : width,
          x: isMobile ? (mobileOpen ? 0 : -300) : 0,
        }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 49,
          background: '#040d07',
          borderRight: '1px solid rgba(34,197,94,0.10)',
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Logo */}
        <div style={{
          height: 64, display: 'flex', alignItems: 'center',
          padding: collapsed && !isMobile ? '0 18px' : '0 20px',
          gap: 12, flexShrink: 0,
          borderBottom: '1px solid rgba(34,197,94,0.08)',
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10, flexShrink: 0,
            background: 'linear-gradient(135deg,#22c55e,#15803d)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 17, boxShadow: '0 4px 14px rgba(34,197,94,0.3)',
          }}>🌿</div>
          <AnimatePresence>
            {(!collapsed || isMobile) && (
              <motion.div
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.2 }}
                style={{ whiteSpace: 'nowrap', lineHeight: 1, flex: 1, minWidth: 0 }}
              >
                <div style={{ fontSize: '0.95rem', fontWeight: 800 }}>
                  <span style={{ color: '#fff' }}>Greeno</span>
                  <span style={{ color: '#4ade80' }}>Planet</span>
                </div>
                <div style={{ fontSize: '0.62rem', color: 'rgba(74,222,128,0.5)', letterSpacing: '0.15em', marginTop: 2 }}>
                  ADMIN PANEL
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {/* Mobile close button */}
          {isMobile && (
            <button onClick={onMobileClose} style={{
              width: 28, height: 28, borderRadius: 7, border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.05)', cursor: 'pointer', color: 'rgba(255,255,255,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', flexShrink: 0,
            }}>×</button>
          )}
        </div>

        {/* Role Badge */}
        <div style={{
          margin: collapsed && !isMobile ? '12px 10px' : '12px 16px',
          padding: collapsed && !isMobile ? '8px 0' : '10px 14px',
          borderRadius: 12,
          background: `rgba(${hexToRgb(rc.color)},0.08)`,
          border: `1px solid rgba(${hexToRgb(rc.color)},0.2)`,
          display: 'flex', alignItems: 'center', gap: 10,
          justifyContent: collapsed && !isMobile ? 'center' : 'flex-start',
        }}>
          <span style={{ fontSize: 18, flexShrink: 0 }}>{rc.badge}</span>
          <AnimatePresence>
            {(!collapsed || isMobile) && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div style={{ fontSize: '0.72rem', color: rc.color, fontWeight: 700, letterSpacing: '0.08em' }}>
                  {rc.label.toUpperCase()}
                </div>
                <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', marginTop: 1 }}>Full Access</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '4px 0', scrollbarWidth: 'none' }}>
          {navSections.map((section) => (
            <div key={section.title}>
              <AnimatePresence>
                {(!collapsed || isMobile) && (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    style={{
                      fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.18em',
                      color: 'rgba(255,255,255,0.2)', padding: '12px 20px 4px',
                    }}
                  >{section.title}</motion.div>
                )}
              </AnimatePresence>
              {section.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} onClick={() => isMobile && onMobileClose?.()}>
                    <div
                      title={collapsed && !isMobile ? item.label : undefined}
                      style={{
                        display: 'flex', alignItems: 'center',
                        gap: 12, padding: collapsed && !isMobile ? '11px 0' : '10px 18px',
                        margin: '2px 8px', borderRadius: 10,
                        justifyContent: collapsed && !isMobile ? 'center' : 'flex-start',
                        background: active ? 'rgba(34,197,94,0.12)' : 'transparent',
                        border: active ? '1px solid rgba(34,197,94,0.2)' : '1px solid transparent',
                        transition: 'background 0.2s, border-color 0.2s', cursor: 'pointer',
                      }}
                      onMouseOver={(e) => { if (!active) e.currentTarget.style.background = 'rgba(34,197,94,0.06)'; }}
                      onMouseOut={(e) => { if (!active) e.currentTarget.style.background = 'transparent'; }}
                    >
                      <span style={{ fontSize: 16, flexShrink: 0, opacity: active ? 1 : 0.7 }}>{item.icon}</span>
                      <AnimatePresence>
                        {(!collapsed || isMobile) && (
                          <motion.span
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            style={{
                              fontSize: '0.85rem', fontWeight: active ? 600 : 400,
                              color: active ? '#4ade80' : 'rgba(255,255,255,0.65)',
                              whiteSpace: 'nowrap',
                            }}
                          >{item.label}</motion.span>
                        )}
                      </AnimatePresence>
                      {active && (!collapsed || isMobile) && (
                        <div style={{
                          marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%',
                          background: '#4ade80', flexShrink: 0,
                          boxShadow: '0 0 8px rgba(74,222,128,0.8)',
                        }} />
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding: '12px 8px', borderTop: '1px solid rgba(34,197,94,0.07)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Link href="/">
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: collapsed && !isMobile ? '10px 0' : '9px 14px',
              borderRadius: 10, cursor: 'pointer',
              justifyContent: collapsed && !isMobile ? 'center' : 'flex-start',
              color: 'rgba(255,255,255,0.45)', fontSize: '0.82rem', transition: 'color 0.2s',
            }}
              onMouseOver={(e) => e.currentTarget.style.color = '#fff'}
              onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}
            >
              <span style={{ fontSize: 15 }}>↖</span>
              <AnimatePresence>
                {(!collapsed || isMobile) && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    Back to Site
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </Link>
          {!isMobile && (
            <button
              onClick={onToggle}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: 8, padding: '9px 14px', borderRadius: 10, cursor: 'pointer',
                background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.12)',
                color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', width: '100%',
                transition: 'background 0.2s',
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(34,197,94,0.12)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'rgba(34,197,94,0.06)'}
            >
              <span style={{ fontSize: 14 }}>{collapsed ? '→' : '←'}</span>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    Collapse
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          )}
        </div>
      </motion.aside>
    </>
  );
}
