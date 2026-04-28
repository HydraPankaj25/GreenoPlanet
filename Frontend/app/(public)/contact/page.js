'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import SectionTitle from '@/components/ui/SectionTitle';
import PageHero from '@/components/ui/PageHero';
import Link from 'next/link';

const contactItems = [
  { icon: '📍', label: 'Address', val: '14, Green Tower, MG Road, Bangalore 560001' },
  { icon: '📞', label: 'Phone', val: '+91 98765 43210' },
  { icon: '✉️', label: 'Email', val: 'hello@greenoplanet.in' },
  { icon: '🕒', label: 'Hours', val: 'Mon–Sat: 9 AM – 6 PM IST' },
];

const faqs = [
  { q: 'How do I know my tree is actually planted?', a: 'Every tree gets GPS coordinates, a planting photo, and monthly updates. View it live on a map in your donor dashboard.' },
  { q: 'Is my donation tax deductible?', a: 'Yes! GreenOPlanet is registered under Section 80G. You receive an instant digital certificate upon donation.' },
  { q: 'Can I gift a tree to someone?', a: 'Absolutely! During checkout, select "Gift a Tree" and enter the recipient\'s name and email. They receive a personalised certificate.' },
  { q: 'What species of trees are planted?', a: 'We plant native species — Neem, Peepal, Banyan, Gulmohar, Mango — chosen based on local climate and community needs.' },
];

export default function ContactPage() {
  const [open, setOpen] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  return (
    <div>
      <PageHero
        label="Get In Touch"
        title="Contact"
        highlight="Us"
        subtitle="Have a question, want to partner, or need help with a donation? We're here for you."
      />

      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <h2 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Send Us a Message
              </h2>
              {sent ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="glass-card p-12 text-center"
                >
                  <div className="text-5xl mb-4">🌱</div>
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>Message Sent!</h3>
                  <p className="text-[14px]" style={{ color: 'rgba(255,255,255,0.5)' }}>We'll reply within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { k: 'name', l: 'Your Name', p: 'Riya Sharma' },
                      { k: 'email', l: 'Email Address', p: 'riya@example.com', type: 'email' },
                    ].map((f) => (
                      <div key={f.k}>
                        <label className="block text-[12px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>{f.l} *</label>
                        <input
                          type={f.type || 'text'}
                          required
                          placeholder={f.p}
                          value={form[f.k]}
                          onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl text-[14px] text-white outline-none transition-all"
                          style={{ background: 'rgba(22,101,52,0.1)', border: '1px solid rgba(34,197,94,0.15)' }}
                          onFocus={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.4)'; }}
                          onBlur={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.15)'; }}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>Subject</label>
                    <input
                      type="text"
                      placeholder="How can we help?"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-[14px] text-white outline-none transition-all"
                      style={{ background: 'rgba(22,101,52,0.1)', border: '1px solid rgba(34,197,94,0.15)' }}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.4)'; }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.15)'; }}
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>Message *</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Tell us about your inquiry..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-[14px] text-white outline-none transition-all resize-none"
                      style={{ background: 'rgba(22,101,52,0.1)', border: '1px solid rgba(34,197,94,0.15)' }}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.4)'; }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(34,197,94,0.15)'; }}
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 rounded-xl font-bold text-white text-[15px]"
                    style={{ background: 'linear-gradient(135deg, #15803d, #22c55e)', boxShadow: '0 4px 20px rgba(34,197,94,0.2)' }}
                  >
                    🌿 Send Message
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Contact Information
              </h2>
              {contactItems.map((c) => (
                <div
                  key={c.label}
                  className="flex items-start gap-4 p-4 rounded-2xl"
                  style={{ background: 'rgba(22,101,52,0.1)', border: '1px solid rgba(34,197,94,0.12)' }}
                >
                  <div
                    className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: 'rgba(34,197,94,0.1)' }}
                  >{c.icon}</div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{c.label}</p>
                    <p className="text-[14px] text-white">{c.val}</p>
                  </div>
                </div>
              ))}
              <div
                className="h-44 rounded-2xl flex items-center justify-center"
                style={{ background: 'rgba(22,101,52,0.08)', border: '1px solid rgba(34,197,94,0.1)' }}
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">🗺️</div>
                  <p className="text-[14px]" style={{ color: 'rgba(255,255,255,0.4)' }}>Interactive Map</p>
                  <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.25)' }}>Google Maps integration coming soon</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ background: 'rgba(22,101,52,0.05)' }}>
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <SectionTitle label="FAQ" title="Frequently Asked" highlight="Questions" center />
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl overflow-hidden"
                style={{ background: 'rgba(10,31,16,0.7)', border: '1px solid rgba(34,197,94,0.1)' }}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-medium text-white text-[14px]">{f.q}</span>
                  <span
                    className="text-green-400 text-xl shrink-0 transition-transform duration-300"
                    style={{ transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)' }}
                  >+</span>
                </button>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-4 text-[14px] leading-relaxed"
                    style={{ borderTop: '1px solid rgba(34,197,94,0.08)', paddingTop: 16, color: 'rgba(255,255,255,0.55)' }}
                  >
                    {f.a}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
