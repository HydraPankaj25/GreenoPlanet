'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { showToast } from '@/components/dashboard/Toast';

const INIT_NOTIFS = [
  { id: 1, type: 'donation', icon: '💰', title: 'New donation received',        body: 'Priya Sharma donated ₹5,000 (5 trees)',              time: '2m ago',  read: false },
  { id: 2, type: 'tree',     icon: '🌳', title: 'Tree status updated',          body: 'Tree #TRE-0921 marked as Healthy by Aarav Kumar',    time: '14m ago', read: false },
  { id: 3, type: 'alert',    icon: '⚠️', title: '12 trees need water urgently', body: 'Rajasthan zone — 12 trees flagged for irrigation',   time: '1h ago',  read: false },
  { id: 4, type: 'task',     icon: '📋', title: 'Task completed',               body: 'Sanjay Rawat completed Task #TSK-005',               time: '2h ago',  read: true  },
  { id: 5, type: 'feedback', icon: '⭐', title: 'New 5-star feedback',           body: 'Ananya Singh left a ⭐⭐⭐⭐⭐ review on TRE-0917',    time: '3h ago',  read: true  },
  { id: 6, type: 'user',     icon: '👤', title: 'New volunteer registered',     body: 'Raju Verma joined as a Volunteer',                   time: '5h ago',  read: true  },
  { id: 7, type: 'system',   icon: '⚙️', title: 'System backup completed',      body: 'Daily backup successful — all data secured',         time: '8h ago',  read: true  },
  { id: 8, type: 'donation', icon: '💰', title: 'Payment failed',               body: 'Suresh Kumar\'s ₹3,000 payment failed (Card declined)', time: '1d ago', read: true  },
];

const typeColor = { donation: '#f59e0b', tree: '#22c55e', alert: '#f87171', task: '#3b82f6', feedback: '#a78bfa', user: '#34d399', system: '#94a3b8' };
const tabs = [['all','All'], ['unread','Unread'], ['donation','Donations'], ['tree','Trees'], ['alert','Alerts']];

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(INIT_NOTIFS);
  const [tab, setTab]       = useState('all');

  const filtered = notifs.filter((n) => {
    if (tab === 'all') return true;
    if (tab === 'unread') return !n.read;
    return n.type === tab;
  });

  const unreadCount = notifs.filter((n) => !n.read).length;

  const markRead = (id) => {
    setNotifs((p) => p.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifs((p) => p.map((n) => ({ ...n, read: true })));
    showToast({ message: 'All notifications marked as read.', type: 'success' });
  };

  const deleteNotif = (id) => {
    setNotifs((p) => p.filter((n) => n.id !== id));
    showToast({ message: 'Notification removed.', type: 'info' });
  };

  return (
    <DashboardShell role="super-admin" pageTitle="Notifications" breadcrumbs={['Dashboard', 'Super Admin', 'Notifications']}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: '1rem', color: '#fff', margin: '0 0 4px' }}>
            All Notifications
            {unreadCount > 0 && <span style={{ marginLeft: 8, fontSize: '0.68rem', fontWeight: 700, padding: '2px 8px', borderRadius: 9999, background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>{unreadCount} unread</span>}
          </h2>
          <p style={{ margin: 0, fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>Real-time platform events</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} style={{ padding: '8px 16px', borderRadius: 10, fontWeight: 700, fontSize: '0.78rem', color: '#4ade80', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)', cursor: 'pointer', whiteSpace: 'nowrap' }}>
            ✅ Mark all read
          </button>
        )}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {tabs.map(([v, l]) => (
          <button key={v} onClick={() => setTab(v)} style={{ padding: '7px 16px', borderRadius: 9, fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.2s', border: '1px solid', borderColor: tab === v ? 'rgba(34,197,94,0.35)' : 'rgba(34,197,94,0.1)', background: tab === v ? 'rgba(34,197,94,0.12)' : 'rgba(34,197,94,0.04)', color: tab === v ? '#4ade80' : 'rgba(255,255,255,0.5)' }}>{l}</button>
        ))}
      </div>

      {/* List */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length === 0 && (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'rgba(255,255,255,0.35)', fontSize: '0.9rem' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔔</div>
            No notifications in this category.
          </div>
        )}
        {filtered.map((n) => (
          <motion.div key={n.id} layout initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}>
            <div
              style={{
                padding: '14px 18px', borderRadius: 14,
                background: n.read ? '#071209' : 'rgba(34,197,94,0.04)',
                border: `1px solid ${n.read ? 'rgba(34,197,94,0.08)' : 'rgba(34,197,94,0.18)'}`,
                display: 'flex', alignItems: 'center', gap: 14,
                cursor: n.read ? 'default' : 'pointer',
                transition: 'border-color 0.2s, background 0.2s',
              }}
              onClick={() => !n.read && markRead(n.id)}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(34,197,94,0.05)'}
              onMouseOut={(e) => e.currentTarget.style.background = n.read ? '#071209' : 'rgba(34,197,94,0.04)'}
            >
              <div style={{
                width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                background: `rgba(${n.type === 'alert' ? '248,113,113' : '34,197,94'},0.08)`,
                border: `1px solid rgba(${n.type === 'alert' ? '248,113,113' : '34,197,94'},0.15)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
              }}>{n.icon}</div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#fff' }}>{n.title}</span>
                  {!n.read && <span style={{ width: 7, height: 7, borderRadius: '50%', background: typeColor[n.type] || '#22c55e', boxShadow: `0 0 6px ${typeColor[n.type] || '#22c55e'}80`, flexShrink: 0 }} />}
                </div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.4 }}>{n.body}</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flexShrink: 0 }}>
                <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', whiteSpace: 'nowrap' }}>{n.time}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); deleteNotif(n.id); }}
                  style={{ width: 26, height: 26, borderRadius: 7, border: '1px solid rgba(248,113,113,0.2)', background: 'rgba(248,113,113,0.08)', cursor: 'pointer', fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f87171' }}
                  title="Remove"
                >×</button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </DashboardShell>
  );
}
