'use client';

import { motion } from 'motion/react';
import SectionTitle from '@/components/ui/SectionTitle';
import CampaignCard from '@/components/ui/CampaignCard';
import Link from 'next/link';

const campaigns = [
  {
    title: 'Rajasthan Desert Reforestation',
    description: 'Transforming barren desert into lush forest zones to combat desertification.',
    raised: 320000, goal: 500000, trees: 1200, emoji: '🌵', urgent: true,
    image: 'https://images.unsplash.com/photo-1542601906897-ecd6c14c2462?w=800&auto=format&q=70',
  },
  {
    title: 'Western Ghats Biodiversity Drive',
    description: 'Planting native species in the Western Ghats to restore biodiversity.',
    raised: 185000, goal: 300000, trees: 800, emoji: '🦋', urgent: false,
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&q=70',
  },
  {
    title: 'Urban Lungs — Delhi Green Belt',
    description: 'Green corridors in Delhi NCR to improve air quality and create urban breathing spaces.',
    raised: 92000, goal: 250000, trees: 500, emoji: '🏙️', urgent: false,
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800&auto=format&q=70',
  },
];

export default function CampaignsPreview() {
  return (
    <section className="section-pad" style={{ background: 'linear-gradient(180deg, rgba(15,45,24,0.25) 0%, transparent 100%)' }}>
      <div className="container">
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
          <SectionTitle label="Active Campaigns" title="Where Your Money" highlight="Grows"
            subtitle="Real campaigns, verified trees, real-time tracking." />
          <Link href="/campaigns" style={{ marginBottom: 56, flexShrink: 0 }}>
            <button
              style={{
                padding: '0.55rem 1.25rem', borderRadius: 9999,
                fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
                border: '1px solid rgba(34,197,94,0.28)',
                color: 'rgba(134,239,172,0.85)', background: 'transparent',
                transition: 'background 0.2s',
              }}
              onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(34,197,94,0.08)'; }}
              onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; }}
            >
              View All →
            </button>
          </Link>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(1, 1fr)',
          gap: 'clamp(0.875rem, 2vw, 1.25rem)',
        }}>
          <style>{`
            @media(min-width: 640px)  { .cpreview-grid { grid-template-columns: repeat(2,1fr) !important; } }
            @media(min-width: 1024px) { .cpreview-grid { grid-template-columns: repeat(3,1fr) !important; } }
          `}</style>
          {campaigns.map((c, i) => (
            <CampaignCard key={c.title} campaign={c} index={i} />
          ))}
        </div>

        {/* Live ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{
            marginTop: 'clamp(1rem, 3vw, 1.5rem)',
            padding: '0.75rem 1.25rem',
            borderRadius: 12,
            background: 'rgba(22,101,52,0.15)',
            border: '1px solid rgba(34,197,94,0.1)',
            display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#ef4444' }} className="pulse-dot" />
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#ef4444', letterSpacing: '0.05em' }}>LIVE</span>
          </div>
          <p style={{ fontSize: 'clamp(0.72rem, 2vw, 0.8rem)', color: 'rgba(255,255,255,0.45)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            Rohit K. just donated ₹500 for a Neem tree in Rajasthan · Priya M. donated ₹1,000 for Western Ghats · Amit S. donated ₹250 in Delhi
          </p>
        </motion.div>
      </div>
    </section>
  );
}
