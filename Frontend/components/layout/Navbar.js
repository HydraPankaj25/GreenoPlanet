'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { label: 'Home',      href: '/' },
  { label: 'About',     href: '/about' },
  { label: 'Services',  href: '/services' },
  { label: 'Campaigns', href: '/campaigns' },
  { label: 'Contact',   href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          height: '72px',
          background: scrolled ? 'rgba(5,15,8,0.95)' : 'rgba(5,15,8,0.6)',
          backdropFilter: scrolled ? 'blur(20px)' : 'blur(10px)',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'blur(10px)',
          borderBottom: scrolled ? '1px solid rgba(34,197,94,0.1)' : 'none',
          transition: 'background 0.4s, border-color 0.4s',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 clamp(1rem,5vw,2.5rem)',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          {/* ── Logo ── */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexShrink: 0 }}>
            <div
              style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'linear-gradient(135deg,#22c55e,#15803d)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, boxShadow: '0 4px 14px rgba(34,197,94,0.3)',
              }}
            >🌿</div>
            <div style={{ lineHeight: 1 }}>
              <div style={{ fontSize: '1rem', fontWeight: 800, letterSpacing: '-0.01em' }}>
                <span style={{ color: '#fff' }}>Greeno</span>
                <span style={{ color: '#4ade80' }}>Planet</span>
              </div>
              <div style={{ fontSize: '9px', color: 'rgba(74,222,128,0.55)', letterSpacing: '0.18em', marginTop: 2, fontWeight: 600 }}>
                PLANT · TRACK · GROW
              </div>
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav style={{ display: 'none', gap: '0.25rem' }} className="desktop-nav">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: 8,
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: active ? '#4ade80' : 'rgba(255,255,255,0.7)',
                    background: active ? 'rgba(34,197,94,0.1)' : 'transparent',
                    border: active ? '1px solid rgba(34,197,94,0.2)' : '1px solid transparent',
                    transition: 'color 0.2s, background 0.2s',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseOver={(e) => { if (!active) e.currentTarget.style.color = '#fff'; }}
                  onMouseOut={(e) => { if (!active) e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* ── CTA + hamburger ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link href="/donate" className="desktop-cta">
              <button
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: 9999,
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: '#000',
                  background: 'linear-gradient(135deg,#f59e0b,#fbbf24)',
                  border: 'none',
                  boxShadow: '0 3px 14px rgba(245,158,11,0.35)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'transform 0.2s',
                }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.04)'; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
              >
                🌳 Donate
              </button>
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="hamburger-btn"
              aria-label="Toggle menu"
              style={{
                width: 40, height: 40, border: '1px solid rgba(34,197,94,0.2)',
                borderRadius: 10, background: 'rgba(34,197,94,0.05)',
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', gap: 5, cursor: 'pointer',
              }}
            >
              <span style={{ width: 18, height: 1.5, background: '#fff', borderRadius: 9, display: 'block', transition: 'transform 0.3s', transform: menuOpen ? 'rotate(45deg) translate(0, 6.5px)' : 'none' }} />
              <span style={{ width: 18, height: 1.5, background: '#fff', borderRadius: 9, display: 'block', opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
              <span style={{ width: 18, height: 1.5, background: '#fff', borderRadius: 9, display: 'block', transition: 'transform 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(0, -6.5px)' : 'none' }} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Overlay ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 99,
              background: 'rgba(5,15,8,0.98)',
              backdropFilter: 'blur(24px)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: '2rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 28 }}>🌿</span>
              <span style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                <span style={{ color: '#fff' }}>Greeno</span>
                <span style={{ color: '#4ade80' }}>Planet</span>
              </span>
            </div>
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={link.href}
                  style={{
                    fontSize: 'clamp(1.5rem, 6vw, 2.2rem)',
                    fontWeight: 700,
                    fontFamily: "'Outfit',sans-serif",
                    color: pathname === link.href ? '#4ade80' : 'rgba(255,255,255,0.75)',
                  }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <Link href="/donate">
                <button
                  style={{
                    marginTop: 8, padding: '0.875rem 2.5rem', borderRadius: 9999,
                    fontWeight: 700, fontSize: '1.1rem', color: '#000', cursor: 'pointer',
                    background: 'linear-gradient(135deg,#f59e0b,#fbbf24)',
                    border: 'none', boxShadow: '0 4px 20px rgba(245,158,11,0.35)',
                  }}
                >
                  🌳 Donate Now
                </button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Media query styles injected as a style tag */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .desktop-cta { display: block !important; }
          .hamburger-btn { display: none !important; }
        }
        .desktop-cta { display: none; }
      `}</style>
    </>
  );
}
