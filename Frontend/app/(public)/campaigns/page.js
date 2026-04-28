'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import CampaignCard from '@/components/ui/CampaignCard';
import PageHero from '@/components/ui/PageHero';

const allCampaigns = [
  {
    title: 'Rajasthan Desert Reforestation',
    description: 'Transforming barren desert land into lush forest zones to combat desertification.',
    raised: 320000, goal: 500000, trees: 1200, emoji: '🌵', urgent: true,
    image: 'https://images.unsplash.com/photo-1542601906897-ecd6c14c2462?w=800&auto=format&q=75',
    category: 'Forests',
  },
  {
    title: 'Western Ghats Biodiversity Drive',
    description: 'Planting native species in the Western Ghats to restore biodiversity and protect endemic wildlife habitats.',
    raised: 185000, goal: 300000, trees: 800, emoji: '🦋', urgent: false,
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&q=75',
    category: 'Biodiversity',
  },
  {
    title: 'Urban Lungs — Delhi Green Belt',
    description: 'Creating green corridors in Delhi NCR to improve air quality.',
    raised: 92000, goal: 250000, trees: 500, emoji: '🏙️', urgent: false,
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800&auto=format&q=75',
    category: 'Urban',
  },
  {
    title: 'Himalayan Buffer Forest',
    description: 'Planting cold-resistant trees along Himalayan slopes to prevent erosion.',
    raised: 450000, goal: 600000, trees: 2000, emoji: '🏔️', urgent: false,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&q=75',
    category: 'Forests',
  },
  {
    title: 'Coastal Mangrove Restoration',
    description: 'Restoring 10 km of mangrove forests along the Odisha coast to protect shorelines.',
    raised: 78000, goal: 400000, trees: 3000, emoji: '🌊', urgent: true,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format&q=75',
    category: 'Coastal',
  },
  {
    title: 'School Forest Initiative',
    description: 'Every participating school gets 50 trees. Students become environmental stewards.',
    raised: 165000, goal: 200000, trees: 600, emoji: '🏫', urgent: false,
    image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&auto=format&q=75',
    category: 'Urban',
  },
];

const cats = ['All', 'Forests', 'Urban', 'Biodiversity', 'Coastal'];

const quickStats = [
  { v: '6', l: 'Active Now' },
  { v: '₹13.7L', l: 'Total Raised' },
  { v: '8,100', l: 'Trees Goal' },
  { v: '23 days', l: 'Avg. Left' },
];

export default function CampaignsPage() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? allCampaigns : allCampaigns.filter((c) => c.category === active);

  return (
    <div>
      <PageHero
        label="Live Campaigns"
        title="Active"
        highlight="Campaigns"
        subtitle="Every campaign is independently verified. Choose one that resonates with you and watch your tree grow."
      >
        {/* Quick stats */}
        <div className="flex flex-wrap justify-center gap-8 mt-10">
          {quickStats.map((s) => (
            <div key={s.l} className="text-center">
              <p className="text-3xl font-black text-green-400" style={{ fontFamily: "'Outfit', sans-serif" }}>{s.v}</p>
              <p className="text-[13px]" style={{ color: 'rgba(255,255,255,0.45)' }}>{s.l}</p>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Filter tabs */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">
        <div className="flex flex-wrap gap-2">
          {cats.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-5 py-2.5 rounded-full text-[13.5px] font-medium transition-all duration-200"
              style={{
                background: active === cat ? '#22c55e' : 'transparent',
                color: active === cat ? '#000' : 'rgba(255,255,255,0.55)',
                border: active === cat ? 'none' : '1px solid rgba(34,197,94,0.2)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((c, i) => (
            <CampaignCard key={c.title} campaign={c} index={i} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-24" style={{ color: 'rgba(255,255,255,0.35)' }}>
            <p className="text-5xl mb-4">🌿</p>
            <p>No campaigns in this category yet.</p>
          </div>
        )}
      </section>
    </div>
  );
}
