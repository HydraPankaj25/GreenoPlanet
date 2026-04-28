'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Sidebar from '@/components/dashboard/Sidebar';
import Topbar from '@/components/dashboard/Topbar';
import ToastContainer from '@/components/dashboard/Toast';

export default function DashboardShell({ role, pageTitle, breadcrumbs, children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setCollapsed(false);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Close mobile sidebar on route change
  useEffect(() => { setMobileOpen(false); }, [pageTitle]);

  const sidebarWidth = isMobile ? 0 : collapsed ? 72 : 260;

  return (
    <div style={{ minHeight: '100vh', background: '#030b06' }}>
      <Sidebar
        role={role}
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
        isMobile={isMobile}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <Topbar
        sidebarWidth={sidebarWidth}
        pageTitle={pageTitle}
        breadcrumbs={breadcrumbs}
        isMobile={isMobile}
        onMobileToggle={() => setMobileOpen(!mobileOpen)}
      />

      <motion.main
        animate={{ paddingLeft: sidebarWidth }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        style={{ minHeight: '100vh', paddingTop: 64 }}
      >
        <div style={{ padding: 'clamp(1rem, 3vw, 2rem)' }}>
          {children}
        </div>
      </motion.main>

      <ToastContainer />
    </div>
  );
}
