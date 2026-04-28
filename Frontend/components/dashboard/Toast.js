'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/* ── Global toast trigger (call anywhere) ───────────────── */
export function showToast({ message, type = 'success', duration = 3500 }) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('gtp-toast', {
        detail: { message, type, duration, id: Date.now() + Math.random() },
      })
    );
  }
}

const typeStyles = {
  success: { icon: '✅', color: '#22c55e', border: 'rgba(34,197,94,0.30)' },
  error:   { icon: '❌', color: '#f87171', border: 'rgba(248,113,113,0.30)' },
  warning: { icon: '⚠️', color: '#f59e0b', border: 'rgba(245,158,11,0.30)' },
  info:    { icon: 'ℹ️', color: '#3b82f6', border: 'rgba(59,130,246,0.30)' },
};

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handler = (e) => {
      const toast = e.detail;
      setToasts((prev) => [...prev.slice(-4), toast]); // max 5
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, toast.duration || 3500);
    };
    window.addEventListener('gtp-toast', handler);
    return () => window.removeEventListener('gtp-toast', handler);
  }, []);

  return (
    <div style={{
      position: 'fixed', top: 80, right: 16, zIndex: 9999,
      display: 'flex', flexDirection: 'column', gap: 8,
      pointerEvents: 'none', maxWidth: 'calc(100vw - 32px)',
    }}>
      <AnimatePresence>
        {toasts.map((toast) => {
          const s = typeStyles[toast.type] || typeStyles.success;
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 60, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.92 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{
                padding: '12px 16px', borderRadius: 12,
                background: '#071209',
                border: `1px solid ${s.border}`,
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                display: 'flex', alignItems: 'center', gap: 10,
                minWidth: 260, maxWidth: 380,
                pointerEvents: 'all',
              }}
            >
              <span style={{ fontSize: 16, flexShrink: 0 }}>{s.icon}</span>
              <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.9)', flex: 1, lineHeight: 1.4 }}>
                {toast.message}
              </span>
              <div style={{ width: 3, alignSelf: 'stretch', borderRadius: 3, background: s.color, flexShrink: 0 }} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
