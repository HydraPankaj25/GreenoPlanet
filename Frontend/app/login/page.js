'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';

export default function LoginPage() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass]  = useState(false);
  const [loading, setLoading]    = useState(false);
  const [error, setError]        = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setError(''); setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    // Demo: redirect to dashboard
    if (email === 'admin@gtp.in' && password === 'admin123') {
      window.location.href = '/dashboard/super-admin';
    } else {
      setError('Invalid email or password. Try admin@gtp.in / admin123');
    }
  };

  const inputBase = {
    width: '100%', padding: '12px 14px', borderRadius: 12, fontSize: '0.9rem',
    color: '#fff', background: 'rgba(34,197,94,0.05)',
    border: '1px solid rgba(34,197,94,0.15)', outline: 'none',
    boxSizing: 'border-box', transition: 'border-color 0.2s',
    fontFamily: "'Inter', sans-serif",
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#030b06', position: 'relative', overflow: 'hidden',
      padding: '1rem',
    }}>
      {/* Bokeh glow blobs */}
      <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: '50vw', height: '50vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,197,94,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: '45vw', height: '45vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.02,
        backgroundImage: 'linear-gradient(rgba(74,222,128,1) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,1) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: '100%', maxWidth: 440,
          background: 'rgba(7,18,9,0.95)',
          border: '1px solid rgba(34,197,94,0.15)',
          borderRadius: 24,
          padding: 'clamp(1.5rem, 5vw, 2.5rem)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
          backdropFilter: 'blur(12px)',
          position: 'relative',
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: '1.25rem' }}>
            <div style={{
              width: 44, height: 44, borderRadius: 13,
              background: 'linear-gradient(135deg,#22c55e,#15803d)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22, boxShadow: '0 6px 20px rgba(34,197,94,0.35)',
            }}>🌿</div>
            <div style={{ lineHeight: 1, textAlign: 'left' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>
                <span style={{ color: '#fff' }}>Greeno</span><span style={{ color: '#4ade80' }}>Planet</span>
              </div>
              <div style={{ fontSize: '0.6rem', color: 'rgba(74,222,128,0.5)', letterSpacing: '0.15em', marginTop: 2 }}>PLANT · TRACK · GROW</div>
            </div>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
            <div style={{ height: 1, width: 40, background: 'rgba(245,158,11,0.5)' }} />
            <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', color: '#f59e0b' }}>SUPER ADMIN</span>
            <div style={{ height: 1, width: 40, background: 'rgba(245,158,11,0.5)' }} />
          </div>
          <h1 style={{ fontFamily: "'Outfit',sans-serif", fontSize: '1.6rem', fontWeight: 800, color: '#fff', margin: 0, letterSpacing: '-0.01em' }}>
            Welcome back 👋
          </h1>
          <p style={{ margin: '6px 0 0', fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)' }}>
            Sign in to access the admin panel
          </p>
        </div>

        {/* Demo hint */}
        <div style={{
          padding: '10px 14px', borderRadius: 10, marginBottom: '1.5rem',
          background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)',
          fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)',
        }}>
          <strong style={{ color: '#60a5fa' }}>Demo:</strong> Use <code style={{ color: '#4ade80' }}>admin@gtp.in</code> / <code style={{ color: '#4ade80' }}>admin123</code>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin}>
          {/* Email */}
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.1em', display: 'block', marginBottom: 7 }}>
              EMAIL ADDRESS
            </label>
            <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@gtp.in" required
              style={inputBase}
              onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.45)'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: 10 }}>
            <label style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.1em', display: 'block', marginBottom: 7 }}>
              PASSWORD
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPass ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" required
                style={{ ...inputBase, paddingRight: 48 }}
                onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.45)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'rgba(255,255,255,0.4)', fontSize: 14,
              }}>
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Forgot */}
          <div style={{ textAlign: 'right', marginBottom: '1.25rem' }}>
            <a href="#" style={{ fontSize: '0.75rem', color: '#4ade80', textDecoration: 'none' }}
              onMouseOver={(e) => e.currentTarget.style.textDecoration = 'underline'}
              onMouseOut={(e) => e.currentTarget.style.textDecoration = 'none'}
            >Forgot password?</a>
          </div>

          {/* Error */}
          {error && (
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
              style={{
                padding: '10px 14px', borderRadius: 10, marginBottom: 14,
                background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.25)',
                fontSize: '0.8rem', color: '#f87171',
              }}>
              ⚠️ {error}
            </motion.div>
          )}

          {/* Submit */}
          <button
            type="submit" disabled={loading}
            style={{
              width: '100%', padding: '13px', borderRadius: 12, fontWeight: 700, fontSize: '0.95rem',
              color: '#000', border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
              background: loading ? 'rgba(34,197,94,0.5)' : 'linear-gradient(135deg,#22c55e,#4ade80)',
              boxShadow: '0 6px 20px rgba(34,197,94,0.3)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              fontFamily: "'Inter', sans-serif",
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}
            onMouseOver={(e) => { if (!loading) { e.currentTarget.style.transform = 'scale(1.01)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(34,197,94,0.4)'; } }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(34,197,94,0.3)'; }}
          >
            {loading ? (
              <><span style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid rgba(0,0,0,0.3)', borderTopColor: '#000', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> Signing in...</>
            ) : '🛠️ Sign In to Admin Panel'}
          </button>
        </form>

        {/* Back link */}
        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)', margin: '1.5rem 0 0' }}>
          <Link href="/" style={{ color: '#4ade80', textDecoration: 'none' }}>← Back to public site</Link>
        </p>
      </motion.div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
