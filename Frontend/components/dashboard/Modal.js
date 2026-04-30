'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const sizes = { sm: 440, md: 560, lg: 720, xl: 920 };

export default function Modal({ open, onClose, title, children, footer, size = 'md' }) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose?.(); };
    if (open) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0, zIndex: 2000,
              background: 'rgba(3,11,6,0.85)',
              backdropFilter: 'blur(8px)',
            }}
          />
          {/* Dialog Wrapper */}
          <div style={{
            position: 'fixed', inset: 0, zIndex: 2001,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            pointerEvents: 'none', padding: '24px'
          }}>
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{
                pointerEvents: 'auto',
                width: '100%', maxWidth: sizes[size] || 560,
                maxHeight: '100%',
                display: 'flex', flexDirection: 'column',
                background: '#071209',
                border: '1px solid rgba(34,197,94,0.18)',
                borderRadius: 20,
                boxShadow: '0 32px 80px rgba(0,0,0,0.65)',
                overflow: 'hidden',
              }}
            >
            {/* Header */}
            <div style={{
              padding: '18px 22px',
              borderBottom: '1px solid rgba(34,197,94,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              flexShrink: 0,
            }}>
              <h3 style={{
                margin: 0, fontFamily: "'Outfit',sans-serif",
                fontWeight: 700, fontSize: '1rem', color: '#fff',
              }}>{title}</h3>
              <button
                onClick={onClose}
                style={{
                  width: 32, height: 32, borderRadius: 8,
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.05)', cursor: 'pointer',
                  color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.2s, color 0.2s', lineHeight: 1,
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(248,113,113,0.15)'; e.currentTarget.style.color = '#f87171'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; }}
              >×</button>
            </div>

            {/* Body */}
            <div style={{ padding: '22px', overflowY: 'auto', flex: 1 }}>
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div style={{
                padding: '14px 22px',
                borderTop: '1px solid rgba(34,197,94,0.08)',
                display: 'flex', gap: 10, justifyContent: 'flex-end',
                flexShrink: 0,
              }}>
                {footer}
              </div>
            )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ─── Shared form field helpers ───────────────────────── */
export function FormField({ label, children, required }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{
        display: 'block', fontSize: '0.68rem', fontWeight: 700,
        color: 'rgba(255,255,255,0.45)', letterSpacing: '0.1em',
        textTransform: 'uppercase', marginBottom: 6,
      }}>
        {label}{required && <span style={{ color: '#f87171', marginLeft: 3 }}>*</span>}
      </label>
      {children}
    </div>
  );
}

export const inputStyle = {
  width: '100%', padding: '10px 13px', borderRadius: 10, fontSize: '0.85rem',
  color: '#fff', background: 'rgba(34,197,94,0.04)',
  border: '1px solid rgba(34,197,94,0.12)',
  outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s',
  fontFamily: "'Inter', sans-serif",
};

export function Input({ style: extraStyle, ...props }) {
  return (
    <input
      {...props}
      style={{ ...inputStyle, ...extraStyle }}
      onFocus={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.4)'; props.onFocus?.(e); }}
      onBlur={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.12)'; props.onBlur?.(e); }}
    />
  );
}

export function Select({ children, style: extraStyle, ...props }) {
  return (
    <select
      {...props}
      style={{ ...inputStyle, cursor: 'pointer', ...extraStyle }}
      onFocus={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.4)'; }}
      onBlur={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.12)'; }}
    >
      {children}
    </select>
  );
}

export function Textarea({ style: extraStyle, ...props }) {
  return (
    <textarea
      {...props}
      style={{ ...inputStyle, resize: 'vertical', minHeight: 90, ...extraStyle }}
      onFocus={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.4)'; }}
      onBlur={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.12)'; }}
    />
  );
}

export function BtnPrimary({ children, onClick, type = 'button', disabled }) {
  return (
    <button
      type={type} onClick={onClick} disabled={disabled}
      style={{
        padding: '10px 24px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem',
        color: '#000', border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
        background: 'linear-gradient(135deg,#22c55e,#4ade80)',
        boxShadow: '0 4px 14px rgba(34,197,94,0.25)',
        opacity: disabled ? 0.6 : 1, transition: 'opacity 0.2s, transform 0.2s',
        fontFamily: "'Inter', sans-serif",
      }}
      onMouseOver={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(1.02)'; }}
      onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
    >
      {children}
    </button>
  );
}

export function BtnGhost({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '10px 20px', borderRadius: 10, fontWeight: 600, fontSize: '0.85rem',
        color: 'rgba(255,255,255,0.65)', cursor: 'pointer',
        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
        transition: 'background 0.2s', fontFamily: "'Inter', sans-serif",
      }}
      onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
      onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
    >
      {children}
    </button>
  );
}
