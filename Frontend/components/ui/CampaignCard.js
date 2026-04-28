'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

export default function CampaignCard({ campaign, index = 0 }) {
  const { title, description, raised, goal, trees, image, emoji, urgent } = campaign;
  const pct = Math.min(Math.round((raised / goal) * 100), 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{
        display: 'flex', flexDirection: 'column',
        background: 'rgba(10,31,16,0.8)',
        border: '1px solid rgba(34,197,94,0.1)',
        borderRadius: 18,
        overflow: 'hidden',
        transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
        height: '100%',
      }}
      whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(34,197,94,0.1)', borderColor: 'rgba(34,197,94,0.28)' }}
    >
      {/* Image */}
      <div style={{ position: 'relative', height: 190, flexShrink: 0, overflow: 'hidden' }}>
        <img
          src={image}
          alt={title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          loading="lazy"
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(10,31,16,1) 0%, rgba(10,31,16,0.4) 45%, transparent 100%)',
        }} />

        {urgent && (
          <div style={{
            position: 'absolute', top: 10, left: 10,
            padding: '3px 10px', borderRadius: 9999,
            fontSize: '0.7rem', fontWeight: 700, color: '#fff',
            background: '#ef4444', boxShadow: '0 0 12px rgba(239,68,68,0.6)',
          }}>
            ● URGENT
          </div>
        )}
        <div style={{
          position: 'absolute', top: 10, right: 10,
          padding: '3px 10px', borderRadius: 9999,
          fontSize: '0.7rem', fontWeight: 500, color: '#fff',
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
        }}>
          {emoji} {trees.toLocaleString()} trees
        </div>

        <h3 style={{
          position: 'absolute', bottom: 10, left: 12, right: 12,
          fontFamily: "'Outfit', sans-serif",
          fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
          fontWeight: 700, color: '#fff', lineHeight: 1.3, margin: 0,
        }}>{title}</h3>
      </div>

      {/* Body */}
      <div style={{ padding: '1rem 1.125rem 1.125rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <p style={{
          flex: 1, fontSize: '0.85rem', lineHeight: 1.6,
          color: 'rgba(255,255,255,0.52)', margin: '0 0 1rem',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {description}
        </p>

        {/* Progress */}
        <div style={{ marginBottom: '0.875rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 6 }}>
            <span style={{ color: 'rgba(255,255,255,0.45)' }}>
              Raised <strong style={{ color: '#4ade80' }}>₹{raised.toLocaleString()}</strong>
            </span>
            <span style={{ color: 'rgba(255,255,255,0.45)' }}>
              Goal <strong style={{ color: 'rgba(255,255,255,0.7)' }}>₹{goal.toLocaleString()}</strong>
            </span>
          </div>
          <div style={{ height: 5, borderRadius: 9999, background: 'rgba(22,101,52,0.5)', overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${pct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: 'easeOut', delay: 0.15 }}
              style={{ height: '100%', borderRadius: 9999, background: 'linear-gradient(90deg,#15803d,#4ade80)' }}
            />
          </div>
          <div style={{ textAlign: 'right', fontSize: '0.78rem', color: '#4ade80', fontWeight: 700, marginTop: 4 }}>{pct}%</div>
        </div>

        <Link href="/campaigns" style={{ display: 'block' }}>
          <button
            style={{
              width: '100%', padding: '0.65rem', borderRadius: 12,
              fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
              background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.18)',
              color: 'rgba(134,239,172,0.9)', transition: 'background 0.2s',
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(34,197,94,0.15)'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(34,197,94,0.08)'; }}
          >
            Support This Campaign →
          </button>
        </Link>
      </div>
    </motion.div>
  );
}
