'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { showToast } from '@/components/dashboard/Toast';

const INIT_FEEDBACK = [
  { id: 'FB-001', donor: 'Priya Sharma',  tree: 'TRE-0921', treeName: 'Neem Tree',   rating: 5, comment: 'Amazing initiative! My tree is growing beautifully. The photos are so satisfying!', date: '10 Apr 2024', avatar: 'PS', replied: false },
  { id: 'FB-002', donor: 'Rahul Mehta',   tree: 'TRE-0920', treeName: 'Peepal Tree', rating: 4, comment: 'Great work by the team. Wish the app had more real-time updates.', date: '08 Apr 2024', avatar: 'RM', replied: true  },
  { id: 'FB-003', donor: 'Ananya Singh',  tree: 'TRE-0917', treeName: 'Gulmohar',    rating: 5, comment: 'Incredible platform. I can literally see my tree grow from my phone!', date: '05 Apr 2024', avatar: 'AS', replied: true  },
  { id: 'FB-004', donor: 'Vikram Patel',  tree: 'TRE-0919', treeName: 'Mango Tree',  rating: 3, comment: 'Tree needs water but no one has visited in 2 weeks. Please improve response time.', date: '01 Apr 2024', avatar: 'VP', replied: false },
  { id: 'FB-005', donor: 'Kavita Rao',    tree: 'TRE-0918', treeName: 'Banyan Tree', rating: 5, comment: 'Transparent and trustworthy. Will definitely donate again!', date: '28 Mar 2024', avatar: 'KR', replied: false },
];

function Stars({ rating, size = 16 }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1,2,3,4,5].map((s) => (
        <span key={s} style={{ fontSize: size, filter: s <= rating ? 'none' : 'grayscale(1) opacity(0.3)' }}>⭐</span>
      ))}
    </div>
  );
}

export default function FeedbackPage() {
  const [feedback, setFeedback] = useState(INIT_FEEDBACK);
  const [ratingF, setRatingF]   = useState('all');
  const [replyId, setReplyId]   = useState(null);
  const [replyText, setReplyText] = useState('');

  const filtered = feedback.filter((f) => ratingF === 'all' || String(f.rating) === ratingF);

  const avg = (feedback.reduce((a, f) => a + f.rating, 0) / feedback.length).toFixed(1);

  const handleReply = (id) => {
    if (!replyText.trim()) { showToast({ message: 'Reply cannot be empty', type: 'error' }); return; }
    setFeedback((p) => p.map((f) => f.id === id ? { ...f, replied: true } : f));
    showToast({ message: 'Reply sent to donor!', type: 'success' });
    setReplyId(null); setReplyText('');
  };

  const handleDelete = (id) => {
    setFeedback((p) => p.filter((f) => f.id !== id));
    showToast({ message: 'Feedback removed.', type: 'warning' });
  };

  const avatarBg = ['#1a4731','#1a2f47','#2e1a47','#472d1a','#1a3a2e'];

  return (
    <DashboardShell role="super-admin" pageTitle="Feedback & Reviews" breadcrumbs={['Dashboard', 'Super Admin', 'Feedback']}>
      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,180px),1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ padding: '1.25rem', borderRadius: 18, background: '#071209', border: '1px solid rgba(245,158,11,0.2)', borderTop: '3px solid #f59e0b', textAlign: 'center' }}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 900, fontSize: '2.5rem', color: '#f59e0b', lineHeight: 1 }}>{avg}</div>
            <Stars rating={Math.round(avg)} size={14} />
            <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', marginTop: 6 }}>Average Rating</div>
          </div>
        </motion.div>
        {[
          { l: 'Total Reviews', v: feedback.length,                                    color: '#fff',    icon: '💬' },
          { l: '5-Star Reviews', v: feedback.filter((f) => f.rating === 5).length,     color: '#f59e0b', icon: '⭐' },
          { l: 'Needs Response', v: feedback.filter((f) => !f.replied).length,          color: '#f87171', icon: '📩' },
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (i+1) * 0.06 }}>
            <div style={{ padding: '1rem 1.25rem', borderRadius: 14, background: '#071209', border: '1px solid rgba(34,197,94,0.10)', display: 'flex', alignItems: 'center', gap: 12, height: '100%', boxSizing: 'border-box' }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: '1.5rem', color: s.color, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600, marginTop: 2 }}>{s.l}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: 6, marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {[['all','All Ratings'],['5','⭐⭐⭐⭐⭐'],['4','⭐⭐⭐⭐'],['3','⭐⭐⭐'],['2','⭐⭐'],['1','⭐']].map(([v,l]) => (
          <button key={v} onClick={() => setRatingF(v)} style={{ padding: '7px 14px', borderRadius: 9, fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer', transition: 'all 0.2s', border: '1px solid', borderColor: ratingF === v ? 'rgba(245,158,11,0.4)' : 'rgba(34,197,94,0.1)', background: ratingF === v ? 'rgba(245,158,11,0.12)' : 'rgba(34,197,94,0.04)', color: ratingF === v ? '#fbbf24' : 'rgba(255,255,255,0.5)' }}>{l}</button>
        ))}
      </div>

      {/* Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map((f, i) => (
          <motion.div key={f.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <div style={{ padding: '1.5rem', borderRadius: 18, background: '#071209', border: '1px solid rgba(34,197,94,0.10)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'flex-start' }}>
                {/* Avatar */}
                <div style={{ width: 44, height: 44, borderRadius: 12, background: avatarBg[i % avatarBg.length], border: '1px solid rgba(34,197,94,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.72rem', fontWeight: 800, color: '#fff', flexShrink: 0 }}>{f.avatar}</div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <span style={{ fontWeight: 700, color: '#fff' }}>{f.donor}</span>
                    <Stars rating={f.rating} size={13} />
                    {f.replied
                      ? <span style={{ fontSize: '0.63rem', fontWeight: 700, padding: '2px 8px', borderRadius: 9999, background: 'rgba(34,197,94,0.1)', color: '#4ade80' }}>✅ Replied</span>
                      : <span style={{ fontSize: '0.63rem', fontWeight: 700, padding: '2px 8px', borderRadius: 9999, background: 'rgba(248,113,113,0.1)', color: '#f87171' }}>⏳ Pending Reply</span>
                    }
                  </div>
                  <p style={{ margin: '0 0 8px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.6, fontStyle: 'italic' }}>"{f.comment}"</p>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)' }}>
                    <span>🌳 {f.treeName} ({f.tree})</span>
                    <span>📅 {f.date}</span>
                  </div>
                </div>
                {/* Actions */}
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  {!f.replied && (
                    <button onClick={() => { setReplyId(replyId === f.id ? null : f.id); setReplyText(''); }} style={{ padding: '7px 14px', borderRadius: 9, fontWeight: 700, fontSize: '0.75rem', color: '#3b82f6', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.22)', cursor: 'pointer' }}>💬 Reply</button>
                  )}
                  <button onClick={() => handleDelete(f.id)} style={{ width: 32, height: 32, borderRadius: 9, fontWeight: 700, fontSize: 12, color: '#f87171', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.22)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🗑️</button>
                </div>
              </div>
              {/* Reply box */}
              {replyId === f.id && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(34,197,94,0.08)' }}>
                  <textarea
                    value={replyText} onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type your reply to the donor..."
                    style={{ width: '100%', padding: '10px 13px', borderRadius: 10, fontSize: '0.85rem', color: '#fff', background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.15)', outline: 'none', resize: 'vertical', minHeight: 80, boxSizing: 'border-box', fontFamily: "'Inter',sans-serif" }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.4)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(34,197,94,0.15)'}
                  />
                  <div style={{ display: 'flex', gap: 8, marginTop: 8, justifyContent: 'flex-end' }}>
                    <button onClick={() => setReplyId(null)} style={{ padding: '7px 16px', borderRadius: 9, fontWeight: 600, fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}>Cancel</button>
                    <button onClick={() => handleReply(f.id)} style={{ padding: '7px 16px', borderRadius: 9, fontWeight: 700, fontSize: '0.8rem', color: '#000', background: 'linear-gradient(135deg,#22c55e,#4ade80)', border: 'none', cursor: 'pointer' }}>Send Reply</button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </DashboardShell>
  );
}
