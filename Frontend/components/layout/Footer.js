'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

const links = {
  Platform:      [{ l: 'Home', h: '/' }, { l: 'About', h: '/about' }, { l: 'Services', h: '/services' }, { l: 'Campaigns', h: '/campaigns' }, { l: 'Contact', h: '/contact' }],
  'Get Involved': [{ l: 'Donate a Tree', h: '/campaigns' }, { l: 'Become a Volunteer', h: '/about#volunteer' }, { l: 'Corporate CSR', h: '/contact' }, { l: 'Track Your Tree', h: '/campaigns' }],
  Legal:         [{ l: 'Privacy Policy', h: '#' }, { l: 'Terms of Service', h: '#' }, { l: 'Cookie Policy', h: '#' }],
};

const stats = [{ v: '50K+', l: 'Trees' }, { v: '1.2K+', l: 'Donors' }, { v: '300+', l: 'Volunteers' }, { v: '14', l: 'States' }];

export default function Footer() {
  return (
    <footer style={{ background: '#030908', borderTop: '1px solid rgba(34,197,94,0.07)' }}>
      <div className="container" style={{ paddingTop: 'clamp(2.5rem, 6vw, 4rem)', paddingBottom: 'clamp(1.5rem, 4vw, 2.5rem)' }}>

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'clamp(2rem, 5vw, 3rem)', marginBottom: 'clamp(2rem, 5vw, 2.5rem)' }}>
          <style>{`
            @media(min-width:640px)  { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
            @media(min-width:1024px) { .footer-grid { grid-template-columns: 2fr 1fr 1fr 1fr !important; } }
          `}</style>

          {/* Brand */}
          <div>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: '1rem' }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: 'linear-gradient(135deg,#22c55e,#15803d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>🌿</div>
              <span style={{ fontSize: '0.95rem', fontWeight: 800 }}>
                <span style={{ color: '#fff' }}>Greeno</span><span style={{ color: '#4ade80' }}>Planet</span>
              </span>
            </Link>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.65, color: 'rgba(255,255,255,0.42)', marginBottom: '1.25rem', maxWidth: '30ch' }}>
              Connecting donors, volunteers, and communities to build a greener planet — one tree at a time.
            </p>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.3)', marginBottom: 8 }}>Newsletter</p>
            <div style={{ display: 'flex', gap: 8, maxWidth: 320 }}>
              <input
                type="email" placeholder="your@email.com"
                style={{
                  flex: 1, padding: '0.55rem 0.875rem', borderRadius: 10, fontSize: '0.82rem',
                  color: '#fff', outline: 'none', minWidth: 0,
                  background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)',
                  transition: 'border-color 0.2s',
                }}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.4)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.15)'; }}
              />
              <button
                style={{
                  padding: '0.55rem 1rem', borderRadius: 10, fontSize: '0.82rem',
                  fontWeight: 700, color: '#fff', border: 'none', cursor: 'pointer',
                  background: 'linear-gradient(135deg,#15803d,#22c55e)',
                  whiteSpace: 'nowrap',
                }}
              >Go</button>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#fff', marginBottom: '1rem' }}>{title}</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {items.map((item) => (
                  <li key={item.l}>
                    <Link href={item.h} style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.42)', transition: 'color 0.2s' }}
                      onMouseOver={(e) => { e.currentTarget.style.color = '#4ade80'; }}
                      onMouseOut={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.42)'; }}
                    >{item.l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(2,1fr)',
          gap: '0.75rem', marginBottom: 'clamp(1.5rem, 4vw, 2rem)',
          padding: 'clamp(1rem, 3vw, 1.5rem)', borderRadius: 16,
          background: 'rgba(22,101,52,0.1)', border: '1px solid rgba(34,197,94,0.08)',
        }}>
          <style>{`@media(min-width:400px){ .footer-stats { grid-template-columns: repeat(4,1fr) !important; } }`}</style>
          {stats.map((s) => (
            <div key={s.l} style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', fontWeight: 900, color: '#4ade80', margin: 0, lineHeight: 1 }}>{s.v}</p>
              <p style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.3)', margin: '4px 0 0' }}>{s.l}</p>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid rgba(34,197,94,0.07)', paddingTop: '1.25rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.28)', margin: 0 }}>
            © {new Date().getFullYear()} GreenOPlanet. All rights reserved. 🌍
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            {['𝕏', 'f', '📸', 'in'].map((s) => (
              <a key={s} href="#"
                style={{
                  width: 34, height: 34, borderRadius: '50%', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.8rem', fontWeight: 700, textDecoration: 'none',
                  border: '1px solid rgba(34,197,94,0.12)',
                  color: 'rgba(255,255,255,0.38)', transition: 'all 0.2s',
                }}
                onMouseOver={(e) => { e.currentTarget.style.color = '#4ade80'; e.currentTarget.style.borderColor = 'rgba(34,197,94,0.35)'; e.currentTarget.style.background = 'rgba(34,197,94,0.07)'; }}
                onMouseOut={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.38)'; e.currentTarget.style.borderColor = 'rgba(34,197,94,0.12)'; e.currentTarget.style.background = 'transparent'; }}
              >{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
