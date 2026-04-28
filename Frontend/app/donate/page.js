'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';

const TREE_TYPES = [
  { id: 'neem',    name: 'Neem Tree',    icon: '🌿', scientific: 'Azadirachta indica', pricePerTree: 250,  benefit: 'Air purifier, medicinal' },
  { id: 'peepal',  name: 'Peepal Tree',  icon: '🍃', scientific: 'Ficus religiosa',    pricePerTree: 300,  benefit: 'O₂ producer, sacred' },
  { id: 'mango',   name: 'Mango Tree',   icon: '🥭', scientific: 'Mangifera indica',   pricePerTree: 350,  benefit: 'Fruit, shade, carbon sink' },
  { id: 'banyan',  name: 'Banyan Tree',  icon: '🌳', scientific: 'Ficus benghalensis', pricePerTree: 400,  benefit: 'Ecosystem pillar, shade' },
  { id: 'gulmohar',name: 'Gulmohar',     icon: '🌸', scientific: 'Delonix regia',      pricePerTree: 280,  benefit: 'Ornamental, biodiversity' },
  { id: 'bamboo',  name: 'Bamboo Grove', icon: '🎋', scientific: 'Bambusa vulgaris',   pricePerTree: 200,  benefit: 'Fast-growing, soil binder' },
];

const LOCATIONS = [
  { id: 'rajasthan', name: 'Rajasthan', desc: 'Arid zone reforestation', icon: '🏜️' },
  { id: 'kerala',    name: 'Kerala',    desc: 'Western Ghats biodiversity', icon: '🌴' },
  { id: 'uttarakhand',name: 'Uttarakhand', desc: 'Himalayan foothills', icon: '🏔️' },
  { id: 'maharashtra',name: 'Maharashtra', desc: 'Deccan plateau greening', icon: '🌾' },
];

const PAYMENT_METHODS = [
  { id: 'upi',   label: 'UPI',          icon: '📱', placeholder: 'yourname@upi' },
  { id: 'card',  label: 'Card',         icon: '💳', placeholder: 'Card Number' },
  { id: 'net',   label: 'Net Banking',  icon: '🏦', placeholder: 'Select Bank' },
];

const PRESET_COUNTS = [1, 2, 5, 10, 25];

export default function DonatePage() {
  const [step, setStep]             = useState(1); // 1 = choose, 2 = details, 3 = payment, 4 = success
  const [treeType, setTreeType]     = useState(null);
  const [location, setLocation]     = useState(null);
  const [treeCount, setTreeCount]   = useState(1);
  const [customCount, setCustomCount] = useState('');
  const [donorName, setDonorName]   = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [panNumber, setPanNumber]   = useState('');
  const [message, setMessage]       = useState('');
  const [payMethod, setPayMethod]   = useState('upi');
  const [upiId, setUpiId]           = useState('');
  const [cardNum, setCardNum]       = useState('');
  const [cardName, setCardName]     = useState('');
  const [cardExp, setCardExp]       = useState('');
  const [cardCvv, setCardCvv]       = useState('');
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors]         = useState({});

  const selectedTree  = TREE_TYPES.find((t) => t.id === treeType);
  const actualCount   = customCount ? parseInt(customCount, 10) || 0 : treeCount;
  const pricePerTree  = selectedTree?.pricePerTree || 250;
  const subtotal      = actualCount * pricePerTree;
  const platformFee   = 0; // 100% to planting
  const total         = subtotal + platformFee;
  const co2           = (actualCount * 10).toFixed(0);

  const progressSteps = ['Choose Trees', 'Your Details', 'Payment', 'Success!'];

  const validate1 = () => {
    if (!treeType) return { treeType: 'Please select a tree type' };
    if (!location) return { location: 'Please select a location' };
    if (actualCount < 1) return { count: 'Must plant at least 1 tree' };
    return {};
  };

  const validate2 = () => {
    const e = {};
    if (!donorName.trim())  e.donorName  = 'Name is required';
    if (!donorEmail.trim() || !donorEmail.includes('@')) e.donorEmail = 'Valid email required';
    return e;
  };

  const validate3 = () => {
    const e = {};
    if (payMethod === 'upi' && !upiId.includes('@')) e.upiId = 'Enter a valid UPI ID (e.g. name@upi)';
    if (payMethod === 'card') {
      if (cardNum.replace(/\s/g,'').length < 16) e.cardNum = 'Enter full 16-digit card number';
      if (!cardName.trim()) e.cardName = 'Cardholder name required';
      if (!cardExp.match(/^\d{2}\/\d{2}$/)) e.cardExp = 'Use MM/YY format';
      if (cardCvv.length < 3) e.cardCvv = '3-digit CVV required';
    }
    return e;
  };

  const next = () => {
    let e = {};
    if (step === 1) e = validate1();
    if (step === 2) e = validate2();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submit = async () => {
    const e = validate3();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 2200));
    setProcessing(false);
    setStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const inputBase = {
    width: '100%', padding: '11px 14px', borderRadius: 10, fontSize: '0.88rem',
    color: '#fff', background: 'rgba(34,197,94,0.04)',
    border: '1px solid rgba(34,197,94,0.15)', outline: 'none',
    boxSizing: 'border-box', fontFamily: "'Inter', sans-serif",
    transition: 'border-color 0.2s',
  };
  const errStyle = { fontSize: '0.7rem', color: '#f87171', marginTop: 4 };
  const labelStyle = { fontSize: '0.68rem', fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.1em', display: 'block', marginBottom: 6 };

  const Field = ({ label, error, children }) => (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={labelStyle}>{label}</label>}
      {children}
      {error && <div style={errStyle}>⚠️ {error}</div>}
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh', background: '#030b06',
      fontFamily: "'Inter', sans-serif",
    }}>
      {/* Glow blobs */}
      <div style={{ position: 'fixed', top: '-10%', left: '-5%', width: '50vw', height: '50vw', borderRadius: '50%', background: 'radial-gradient(circle,rgba(34,197,94,0.06),transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '-10%', right: '-5%', width: '40vw', height: '40vw', borderRadius: '50%', background: 'radial-gradient(circle,rgba(245,158,11,0.05),transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

      {/* Topbar */}
      <div style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(3,11,6,0.96)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(34,197,94,0.08)' }}>
        <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 clamp(1rem,4vw,2rem)', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg,#22c55e,#15803d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🌿</div>
            <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>
              <span style={{ color: '#fff' }}>Greeno</span><span style={{ color: '#4ade80' }}>Planet</span>
            </span>
          </Link>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            {progressSteps.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {i > 0 && <div style={{ width: 20, height: 1, background: i < step ? '#22c55e' : 'rgba(255,255,255,0.1)' }} />}
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: i + 1 === step ? '#f59e0b' : i + 1 < step ? '#22c55e' : 'rgba(255,255,255,0.15)',
                  boxShadow: i + 1 === step ? '0 0 8px rgba(245,158,11,0.8)' : i + 1 < step ? '0 0 6px rgba(34,197,94,0.5)' : 'none',
                  transition: 'all 0.3s',
                }} title={s} />
              </div>
            ))}
            <span style={{ marginLeft: 8, fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', display: 'none' }} className="step-label">Step {step}/4</span>
          </div>
          <Link href="/" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', textDecoration: 'none' }}>← Back</Link>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: 'clamp(1.5rem,5vw,2.5rem) clamp(1rem,4vw,2rem)', position: 'relative', zIndex: 1 }}>

        {/* Step header */}
        {step < 4 && (
          <motion.div key={`h${step}`} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#4ade80', letterSpacing: '0.18em', marginBottom: 8 }}>STEP {step} OF 3</div>
            <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 'clamp(1.6rem,4vw,2.25rem)', color: '#fff', margin: '0 0 8px', letterSpacing: '-0.01em' }}>
              {step === 1 && '🌱 Choose Your Trees'}
              {step === 2 && '👤 Your Details'}
              {step === 3 && '💳 Complete Payment'}
            </h1>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(255,255,255,0.45)' }}>
              {step === 1 && 'Pick tree species, location, and how many trees to plant'}
              {step === 2 && 'We need a few details to issue your receipt and 80G certificate'}
              {step === 3 && 'Your payment is secured with SSL. 100% goes to planting.'}
            </p>
          </motion.div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: step < 4 ? 'minmax(0,1fr) minmax(0,280px)' : '1fr', gap: '1.5rem', alignItems: 'start' }}>

          {/* ── STEP 1: Choose Trees ── */}
          {step === 1 && (
            <AnimatePresence mode="wait">
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>

                {/* Tree Type */}
                <div style={{ marginBottom: '1.75rem' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em', marginBottom: 12 }}>CHOOSE TREE SPECIES</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,160px),1fr))', gap: 10 }}>
                    {TREE_TYPES.map((t) => (
                      <div key={t.id} onClick={() => { setTreeType(t.id); setErrors((e) => ({ ...e, treeType: '' })); }} style={{
                        padding: '14px', borderRadius: 14, cursor: 'pointer',
                        background: treeType === t.id ? 'rgba(34,197,94,0.12)' : 'rgba(34,197,94,0.03)',
                        border: `1.5px solid ${treeType === t.id ? '#22c55e' : 'rgba(34,197,94,0.1)'}`,
                        transition: 'all 0.2s',
                      }}>
                        <div style={{ fontSize: 28, marginBottom: 6 }}>{t.icon}</div>
                        <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.85rem', marginBottom: 2 }}>{t.name}</div>
                        <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.4)', marginBottom: 6, fontStyle: 'italic' }}>{t.scientific}</div>
                        <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>{t.benefit}</div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#fbbf24' }}>₹{t.pricePerTree}/tree</div>
                      </div>
                    ))}
                  </div>
                  {errors.treeType && <div style={errStyle}>⚠️ {errors.treeType}</div>}
                </div>

                {/* Location */}
                <div style={{ marginBottom: '1.75rem' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em', marginBottom: 12 }}>CHOOSE LOCATION</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,160px),1fr))', gap: 10 }}>
                    {LOCATIONS.map((l) => (
                      <div key={l.id} onClick={() => { setLocation(l.id); setErrors((e) => ({ ...e, location: '' })); }} style={{
                        padding: '14px', borderRadius: 14, cursor: 'pointer',
                        background: location === l.id ? 'rgba(59,130,246,0.12)' : 'rgba(255,255,255,0.03)',
                        border: `1.5px solid ${location === l.id ? '#3b82f6' : 'rgba(255,255,255,0.08)'}`,
                        transition: 'all 0.2s',
                      }}>
                        <div style={{ fontSize: 24, marginBottom: 6 }}>{l.icon}</div>
                        <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.88rem', marginBottom: 3 }}>{l.name}</div>
                        <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)' }}>{l.desc}</div>
                      </div>
                    ))}
                  </div>
                  {errors.location && <div style={errStyle}>⚠️ {errors.location}</div>}
                </div>

                {/* Count */}
                <div style={{ marginBottom: '1.75rem' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em', marginBottom: 12 }}>HOW MANY TREES?</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                    {PRESET_COUNTS.map((n) => (
                      <button key={n} onClick={() => { setTreeCount(n); setCustomCount(''); }} style={{
                        padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
                        background: treeCount === n && !customCount ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.05)',
                        border: `1.5px solid ${treeCount === n && !customCount ? '#f59e0b' : 'rgba(255,255,255,0.1)'}`,
                        color: treeCount === n && !customCount ? '#fbbf24' : 'rgba(255,255,255,0.7)',
                        transition: 'all 0.2s',
                      }}>{n}</button>
                    ))}
                    <input
                      type="number" value={customCount} onChange={(e) => { setCustomCount(e.target.value); setTreeCount(0); }}
                      placeholder="Custom"
                      style={{ ...inputBase, width: 90, textAlign: 'center', padding: '10px', border: `1.5px solid ${customCount ? '#f59e0b' : 'rgba(255,255,255,0.1)'}` }}
                    />
                  </div>
                  {errors.count && <div style={errStyle}>⚠️ {errors.count}</div>}
                </div>

                <button onClick={next} style={{
                  width: '100%', padding: '14px', borderRadius: 12, fontWeight: 700, fontSize: '1rem',
                  color: '#000', border: 'none', cursor: 'pointer',
                  background: 'linear-gradient(135deg,#22c55e,#4ade80)',
                  boxShadow: '0 6px 22px rgba(34,197,94,0.35)',
                  fontFamily: "'Inter',sans-serif",
                }}>Continue →</button>
              </motion.div>
            </AnimatePresence>
          )}

          {/* ── STEP 2: Donor Details ── */}
          {step === 2 && (
            <AnimatePresence mode="wait">
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div style={{ background: '#071209', border: '1px solid rgba(34,197,94,0.1)', borderRadius: 18, padding: '1.75rem' }}>
                  <Field label="FULL NAME *" error={errors.donorName}>
                    <input value={donorName} onChange={(e) => setDonorName(e.target.value)} placeholder="Your full name" style={inputBase}
                      onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
                    />
                  </Field>
                  <Field label="EMAIL ADDRESS *" error={errors.donorEmail}>
                    <input type="email" value={donorEmail} onChange={(e) => setDonorEmail(e.target.value)} placeholder="you@email.com" style={inputBase}
                      onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
                    />
                  </Field>
                  <Field label="PHONE (optional)">
                    <input type="tel" value={donorPhone} onChange={(e) => setDonorPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" style={inputBase}
                      onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
                    />
                  </Field>
                  <Field label="PAN CARD (for 80G certificate)">
                    <input value={panNumber} onChange={(e) => setPanNumber(e.target.value.toUpperCase())} placeholder="ABCDE1234F" style={{ ...inputBase, fontFamily: 'monospace', letterSpacing: '0.1em' }}
                      onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
                    />
                  </Field>
                  <Field label="PERSONAL MESSAGE (optional)">
                    <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Leave a note — 'Planting for my daughter's birthday 🌱'" rows={3}
                      style={{ ...inputBase, resize: 'vertical', minHeight: 80 }}
                      onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
                    />
                  </Field>

                  <div style={{ display: 'flex', gap: 10 }}>
                    <button onClick={() => { setStep(1); setErrors({}); }} style={{ flex: 1, padding: '12px', borderRadius: 12, fontWeight: 600, fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}>← Back</button>
                    <button onClick={next} style={{ flex: 2, padding: '12px', borderRadius: 12, fontWeight: 700, fontSize: '0.95rem', color: '#000', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#22c55e,#4ade80)', fontFamily: "'Inter',sans-serif" }}>Continue →</button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          {/* ── STEP 3: Payment ── */}
          {step === 3 && (
            <AnimatePresence mode="wait">
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div style={{ background: '#071209', border: '1px solid rgba(34,197,94,0.1)', borderRadius: 18, padding: '1.75rem' }}>
                  {/* Method tabs */}
                  <div style={{ display: 'flex', gap: 8, marginBottom: '1.5rem' }}>
                    {PAYMENT_METHODS.map((m) => (
                      <button key={m.id} onClick={() => { setPayMethod(m.id); setErrors({}); }} style={{
                        flex: 1, padding: '10px 8px', borderRadius: 10, fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer',
                        background: payMethod === m.id ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.04)',
                        border: `1.5px solid ${payMethod === m.id ? '#22c55e' : 'rgba(255,255,255,0.1)'}`,
                        color: payMethod === m.id ? '#4ade80' : 'rgba(255,255,255,0.55)',
                        transition: 'all 0.2s',
                      }}>
                        <span style={{ fontSize: 16, display: 'block', marginBottom: 3 }}>{m.icon}</span>
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {/* UPI */}
                  {payMethod === 'upi' && (
                    <Field label="UPI ID *" error={errors.upiId}>
                      <input value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="yourname@upi" style={inputBase}
                        onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                        onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
                      />
                    </Field>
                  )}

                  {/* Card */}
                  {payMethod === 'card' && (
                    <>
                      <Field label="CARD NUMBER *" error={errors.cardNum}>
                        <input value={cardNum} onChange={(e) => {
                          const raw = e.target.value.replace(/\D/g,'').slice(0,16);
                          setCardNum(raw.replace(/(.{4})/g,'$1 ').trim());
                        }} placeholder="1234 5678 9012 3456" style={{ ...inputBase, fontFamily: 'monospace', letterSpacing: '0.12em' }}
                          onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                          onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
                        />
                      </Field>
                      <Field label="NAME ON CARD *" error={errors.cardName}>
                        <input value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="Priya Sharma" style={inputBase}
                          onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                          onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
                        />
                      </Field>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <Field label="EXPIRY (MM/YY) *" error={errors.cardExp}>
                          <input value={cardExp} onChange={(e) => {
                            const v = e.target.value.replace(/\D/g,'').slice(0,4);
                            setCardExp(v.length > 2 ? `${v.slice(0,2)}/${v.slice(2)}` : v);
                          }} placeholder="08/27" style={inputBase}
                            onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                            onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
                          />
                        </Field>
                        <Field label="CVV *" error={errors.cardCvv}>
                          <input type="password" maxLength={3} value={cardCvv} onChange={(e) => setCardCvv(e.target.value.replace(/\D/g,'').slice(0,3))} placeholder="•••" style={inputBase}
                            onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                            onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
                          />
                        </Field>
                      </div>
                    </>
                  )}

                  {/* Net Banking */}
                  {payMethod === 'net' && (
                    <Field label="SELECT BANK">
                      <select style={{ ...inputBase }} defaultValue="">
                        <option value="" disabled style={{ background: '#071209' }}>Choose your bank...</option>
                        {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'PNB', 'Bank of Baroda', 'Canara Bank'].map((b) => (
                          <option key={b} value={b} style={{ background: '#071209' }}>{b}</option>
                        ))}
                      </select>
                    </Field>
                  )}

                  {/* Trust badges */}
                  <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', padding: '12px 0', borderTop: '1px solid rgba(34,197,94,0.06)', marginTop: 8, marginBottom: 16 }}>
                    {['🔒 SSL Secured', '💯 100% to Planting', '📋 80G Eligible', '✅ RBI Compliant'].map((b) => (
                      <span key={b} style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>{b}</span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: 10 }}>
                    <button onClick={() => { setStep(2); setErrors({}); }} style={{ flex: 1, padding: '12px', borderRadius: 12, fontWeight: 600, fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}>← Back</button>
                    <button onClick={submit} disabled={processing} style={{
                      flex: 2, padding: '12px', borderRadius: 12, fontWeight: 700, fontSize: '0.95rem',
                      color: '#000', border: 'none', cursor: processing ? 'not-allowed' : 'pointer',
                      background: processing ? 'rgba(34,197,94,0.5)' : 'linear-gradient(135deg,#22c55e,#4ade80)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      fontFamily: "'Inter',sans-serif",
                    }}>
                      {processing
                        ? <><span style={{ width: 16, height: 16, border: '2px solid rgba(0,0,0,0.3)', borderTopColor: '#000', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} /> Processing...</>
                        : `🌳 Pay ₹${total.toLocaleString()}`
                      }
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          {/* ── STEP 4: Success ── */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
              style={{ gridColumn: '1/-1', maxWidth: 580, margin: '0 auto', width: '100%', textAlign: 'center' }}
            >
              {/* Confetti-ish decoration */}
              <div style={{ position: 'relative', marginBottom: '2rem' }}>
                <motion.div
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                  style={{
                    width: 100, height: 100, borderRadius: '50%', margin: '0 auto',
                    background: 'linear-gradient(135deg,rgba(34,197,94,0.2),rgba(132,204,22,0.1))',
                    border: '2px solid rgba(34,197,94,0.35)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44,
                    boxShadow: '0 0 40px rgba(34,197,94,0.25)',
                  }}
                >🌳</motion.div>
              </div>

              <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 900, fontSize: 'clamp(1.8rem,5vw,2.75rem)', color: '#fff', margin: '0 0 12px', letterSpacing: '-0.01em' }}>
                Your tree is being planted! 🎉
              </h1>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.55)', margin: '0 auto 2rem', maxWidth: '40ch', lineHeight: 1.6 }}>
                Thank you, <strong style={{ color: '#fff' }}>{donorName || 'Friend'}</strong>! Your {actualCount} {selectedTree?.name || 'tree'}{actualCount !== 1 ? 's' : ''} will be planted in {LOCATIONS.find((l) => l.id === location)?.name}. You'll receive an email confirmation shortly.
              </p>

              {/* Receipt card */}
              <div style={{ background: '#071209', border: '1px solid rgba(34,197,94,0.15)', borderRadius: 20, padding: '1.75rem', marginBottom: '1.5rem', textAlign: 'left' }}>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, color: '#4ade80', marginBottom: '1rem', fontSize: '0.85rem' }}>🧾 DONATION SUMMARY</div>
                {[
                  ['Tree Species', `${selectedTree?.icon} ${selectedTree?.name}`],
                  ['Location', LOCATIONS.find((l) => l.id === location)?.name || '-'],
                  ['Number of Trees', `🌳 ${actualCount}`],
                  ['Amount Paid', `₹${total.toLocaleString()}`],
                  ['CO₂ Impact', `~${co2} kg offset/year`],
                  ['80G Tax Benefit', `₹${Math.round(total * 0.5).toLocaleString()} (50% u/s 80G)`],
                  ['Payment Method', PAYMENT_METHODS.find((m) => m.id === payMethod)?.label],
                  ['Confirmation', `DON-${Date.now().toString().slice(-6)}`],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid rgba(34,197,94,0.06)', flexWrap: 'wrap', gap: 6 }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{k}</span>
                    <span style={{ fontSize: '0.82rem', color: '#fff', fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/dashboard/donor">
                  <button style={{ padding: '12px 28px', borderRadius: 12, fontWeight: 700, fontSize: '0.95rem', color: '#000', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#22c55e,#4ade80)', boxShadow: '0 4px 16px rgba(34,197,94,0.3)', fontFamily: "'Inter',sans-serif" }}>
                    🌳 View My Trees
                  </button>
                </Link>
                <Link href="/">
                  <button style={{ padding: '12px 24px', borderRadius: 12, fontWeight: 600, fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer' }}>
                    ← Back to Home
                  </button>
                </Link>
              </div>
            </motion.div>
          )}

          {/* ── ORDER SUMMARY SIDEBAR ── */}
          {step < 4 && (
            <div style={{ position: 'sticky', top: 80 }}>
              <div style={{ background: '#071209', border: '1px solid rgba(34,197,94,0.12)', borderRadius: 18, padding: '1.5rem' }}>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, color: '#fff', fontSize: '0.9rem', marginBottom: '1.1rem' }}>🧾 Order Summary</div>

                {selectedTree ? (
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(34,197,94,0.06)', marginBottom: 12 }}>
                    <span style={{ fontSize: 24 }}>{selectedTree.icon}</span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.85rem' }}>{selectedTree.name}</div>
                      <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)' }}>₹{selectedTree.pricePerTree} × {actualCount}</div>
                    </div>
                  </div>
                ) : (
                  <div style={{ padding: '10px 0', borderBottom: '1px solid rgba(34,197,94,0.06)', marginBottom: 12, fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)' }}>No tree selected yet</div>
                )}

                {location && (
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)', marginBottom: 12 }}>
                    📍 {LOCATIONS.find((l) => l.id === location)?.name}
                  </div>
                )}

                {[
                  ['Trees', actualCount],
                  ['Price per tree', `₹${pricePerTree}`],
                  ['Platform fee', '₹0'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>
                    <span>{k}</span><span>{v}</span>
                  </div>
                ))}

                <div style={{ borderTop: '1px solid rgba(34,197,94,0.1)', paddingTop: 12, marginTop: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem' }}>Total</span>
                  <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 900, fontSize: '1.3rem', color: '#fbbf24' }}>₹{total.toLocaleString()}</span>
                </div>

                {actualCount > 0 && (
                  <div style={{ marginTop: 12, padding: '10px 12px', borderRadius: 10, background: 'rgba(34,197,94,0.07)', border: '1px solid rgba(34,197,94,0.12)', fontSize: '0.72rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
                    🌍 Your {actualCount} tree{actualCount !== 1 ? 's' : ''} will offset <strong style={{ color: '#4ade80' }}>~{co2} kg of CO₂</strong> per year
                  </div>
                )}

                {total >= 500 && (
                  <div style={{ marginTop: 10, padding: '8px 12px', borderRadius: 10, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)', fontSize: '0.7rem', color: '#fbbf24' }}>
                    📋 80G Certificate worth ₹{Math.round(total * 0.5).toLocaleString()} included
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 640px) {
          .step-label { display: inline !important; }
        }
        @media (max-width: 700px) {
          div[style*="grid-template-columns: minmax(0,1fr) minmax(0,280px)"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
