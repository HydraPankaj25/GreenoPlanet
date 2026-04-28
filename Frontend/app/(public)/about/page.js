'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import SectionTitle from '@/components/ui/SectionTitle';
import PageHero from '@/components/ui/PageHero';

const values = [
  { icon: '🌍', title: 'Transparency', desc: 'Every donated rupee is tracked. You see exactly where your money goes and which tree it grew.' },
  { icon: '🤝', title: 'Community', desc: 'We bridge urban donors with rural communities who plant and care for trees.' },
  { icon: '📊', title: 'Accountability', desc: 'GPS tracking, photo uploads, and growth logs ensure every tree is documented end-to-end.' },
  { icon: '🌱', title: 'Sustainability', desc: 'We plant native species chosen for local climates, ensuring long-term ecosystem health.' },
];

const team = [
  { name: 'Arjun Patel', role: 'Founder & CEO', emoji: '👨‍💼', exp: 8 },
  { name: 'Dr. Meera Iyer', role: 'Chief Ecologist', emoji: '👩‍🔬', exp: 12 },
  { name: 'Ravi Kumar', role: 'Tech Lead', emoji: '👨‍💻', exp: 6 },
  { name: 'Sunita Sharma', role: 'Head of Volunteers', emoji: '👩‍🌾', exp: 5 },
];

const timeline = [
  { year: '2018', event: 'Founded with 100 volunteer planters in Bangalore' },
  { year: '2019', event: 'First 1,000 trees planted across 3 states' },
  { year: '2020', event: 'Launched digital tracking platform' },
  { year: '2021', event: 'Partnered with WWF India for biodiversity campaigns' },
  { year: '2022', event: 'Crossed 10,000 trees and ₹50L in donations' },
  { year: '2023', event: 'Expanded to 12 states with 300+ volunteers' },
  { year: '2024', event: 'Reached 50,000 trees — going national' },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        label="Our Story"
        title="About"
        highlight="GreenOPlanet"
        subtitle="A technology-driven environmental organization on a mission to plant 1 million trees across India by 2030, with full transparency for every donor."
      />

      {/* Mission */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <SectionTitle
                label="Our Mission"
                title="Building a"
                highlight="Greener India"
                subtitle="GreenOPlanet was born from a simple question: What if every Indian could plant a tree without leaving their city?"
              />
              <p className="text-[15px] leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.55)' }}>
                We leverage technology to close the gap between those who want to contribute and the communities who make it happen. Our platform ensures every rupee plants a verified, GPS-tracked tree.
              </p>
              <p className="text-[15px] leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.55)' }}>
                We work with local governments, NGOs, and community leaders to identify optimal planting locations.
              </p>
              <Link href="/campaigns">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  className="px-8 py-4 rounded-full font-bold text-white text-[15px]"
                  style={{ background: 'linear-gradient(135deg, #15803d, #22c55e)', boxShadow: '0 4px 24px rgba(34,197,94,0.25)' }}
                >
                  🌳 Support Our Mission
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&auto=format&q=75"
                  alt="Our mission"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div
                className="absolute -bottom-5 -right-5 p-5 rounded-2xl"
                style={{ background: 'rgba(10,31,16,0.95)', border: '1px solid rgba(34,197,94,0.2)', backdropFilter: 'blur(16px)' }}
              >
                <p className="text-3xl font-black text-green-400" style={{ fontFamily: "'Outfit', sans-serif" }}>1M</p>
                <p className="text-[13px]" style={{ color: 'rgba(255,255,255,0.5)' }}>Trees by 2030</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad" style={{ background: 'rgba(22,101,52,0.06)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionTitle label="Our Values" title="What We" highlight="Stand For" center />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09 }}
                className="glass-card-hover p-6 text-center"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-white text-[17px] mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>{v.title}</h3>
                <p className="text-[13.5px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <SectionTitle label="Our Journey" title="From Seed to" highlight="Movement" center />
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px" style={{ background: 'rgba(34,197,94,0.2)' }} />
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`flex items-center gap-6 mb-7 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <div
                    className="inline-block px-4 py-3 rounded-xl text-[14px]"
                    style={{ background: 'rgba(22,101,52,0.15)', border: '1px solid rgba(34,197,94,0.12)', color: 'rgba(255,255,255,0.65)' }}
                  >
                    {item.event}
                  </div>
                </div>
                <div
                  className="relative z-10 w-14 h-14 shrink-0 rounded-full flex items-center justify-center font-black text-white text-[13px]"
                  style={{ background: 'linear-gradient(135deg, #15803d, #22c55e)', boxShadow: '0 0 20px rgba(34,197,94,0.2)', fontFamily: "'Outfit', sans-serif" }}
                >
                  '{item.year.slice(2)}
                </div>
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad" id="volunteer" style={{ background: 'rgba(22,101,52,0.06)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionTitle label="The Team" title="People Behind the" highlight="Platform" center />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09 }}
                className="glass-card-hover p-6 text-center"
              >
                <div
                  className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center text-4xl"
                  style={{ background: 'rgba(22,101,52,0.2)', border: '1px solid rgba(34,197,94,0.15)' }}
                >
                  {m.emoji}
                </div>
                <h3 className="font-bold text-white mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>{m.name}</h3>
                <p className="text-green-400 text-[13.5px] mb-1.5">{m.role}</p>
                <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.35)' }}>{m.exp} years experience</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
