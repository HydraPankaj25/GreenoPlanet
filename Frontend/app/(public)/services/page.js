'use client';

import { motion } from 'motion/react';
import SectionTitle from '@/components/ui/SectionTitle';
import PageHero from '@/components/ui/PageHero';
import Link from 'next/link';

const services = [
  {
    icon: '🌳', title: 'Tree Plantation',
    desc: 'Large-scale plantation drives using native, climate-appropriate species. Every tree is planted by trained volunteers.',
    features: ['Native species selection', 'Community-led planting', 'Monsoon timing optimization', 'Soil assessment'],
    accent: '#4ade80', bg: 'rgba(74,222,128,0.05)', border: 'rgba(74,222,128,0.18)',
  },
  {
    icon: '📍', title: 'GPS Tree Tracking',
    desc: 'Every planted tree gets a unique GPS coordinate and QR code. Donors can view their tree on a live map from anywhere.',
    features: ['Real-time GPS location', 'Google Maps integration', 'QR code certificate', 'Growth history'],
    accent: '#60a5fa', bg: 'rgba(96,165,250,0.05)', border: 'rgba(96,165,250,0.18)',
  },
  {
    icon: '📸', title: 'Photo Monitoring',
    desc: 'Monthly photo updates from volunteers show your tree\'s progress over time.',
    features: ['Monthly photo updates', 'Growth comparison', 'Time-lapse feature', 'Volunteer reports'],
    accent: '#c084fc', bg: 'rgba(192,132,252,0.05)', border: 'rgba(192,132,252,0.18)',
  },
  {
    icon: '💰', title: 'Fundraising Campaigns',
    desc: 'Create or support transparent campaigns with real-time fund tracking and donor leaderboards.',
    features: ['Campaign creation', 'Progress bars', 'Donor leaderboards', '80G tax receipts'],
    accent: '#f59e0b', bg: 'rgba(245,158,11,0.05)', border: 'rgba(245,158,11,0.18)',
  },
  {
    icon: '👷', title: 'Volunteer Management',
    desc: 'Our platform connects, trains, and dispatches volunteers across India — each verified and trained.',
    features: ['Volunteer onboarding', 'Task assignments', 'Training modules', 'Performance tracking'],
    accent: '#fb923c', bg: 'rgba(251,146,60,0.05)', border: 'rgba(251,146,60,0.18)',
  },
  {
    icon: '🔔', title: 'Notification System',
    desc: 'Stay connected with your tree\'s journey via email, SMS, and push notifications.',
    features: ['Email & SMS alerts', 'Water need alerts', 'Growth milestones', 'Seasonal reports'],
    accent: '#2dd4bf', bg: 'rgba(45,212,191,0.05)', border: 'rgba(45,212,191,0.18)',
  },
];

const highlights = [
  { icon: '🌱', v: '52K+', l: 'Trees Planted' },
  { icon: '📍', v: '14', l: 'States Covered' },
  { icon: '✅', v: '96%', l: 'Survival Rate' },
  { icon: '⭐', v: '4.9/5', l: 'Donor Rating' },
];

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        label="What We Offer"
        title="Our"
        highlight="Services"
        subtitle="From planting to tracking, from donating to volunteering — a complete ecosystem for environmental action."
      />

      {/* Highlights */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 -mt-8 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.l}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09 }}
              className="glass-card p-5 text-center"
            >
              <div className="text-3xl mb-2">{h.icon}</div>
              <p className="text-2xl font-black text-green-400 mb-0.5" style={{ fontFamily: "'Outfit', sans-serif" }}>{h.v}</p>
              <p className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.35)' }}>{h.l}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionTitle label="Core Services" title="Everything You Need to" highlight="Make an Impact" center />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="p-6 rounded-2xl transition-all duration-300 group"
                style={{ background: s.bg, border: `1px solid ${s.border}` }}
                whileHover={{ y: -8, boxShadow: `0 24px 60px ${s.accent}12` }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: `${s.accent}15`, border: `1px solid ${s.accent}30` }}
                >
                  {s.icon}
                </div>
                <h3 className="text-[18px] font-bold text-white mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>{s.title}</h3>
                <p className="text-[14px] leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.55)' }}>{s.desc}</p>
                <ul className="space-y-1.5">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-[13px]" style={{ color: 'rgba(255,255,255,0.45)' }}>
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: s.accent }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl"
            style={{ background: 'rgba(22,101,52,0.15)', border: '1px solid rgba(34,197,94,0.15)' }}
          >
            <p className="text-5xl mb-4">🌿</p>
            <h2 className="text-3xl font-black text-white mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>Ready to Get Started?</h2>
            <p className="text-[15px] mb-8" style={{ color: 'rgba(255,255,255,0.55)' }}>Join our community of changemakers and plant your first tree today.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/campaigns">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  className="px-8 py-4 rounded-full font-bold text-black text-[15px]"
                  style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)' }}
                >
                  🌳 Donate a Tree
                </motion.button>
              </Link>
              <Link href="/contact">
                <button
                  className="px-8 py-4 rounded-full font-semibold text-[15px] transition-all"
                  style={{ border: '1px solid rgba(34,197,94,0.3)', color: 'rgba(134,239,172,0.85)' }}
                  onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(34,197,94,0.08)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; }}
                >
                  Contact Us
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
