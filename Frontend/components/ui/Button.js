'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  icon,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 cursor-pointer';

  const variants = {
    primary:
      'bg-gradient-to-r from-amber-500 to-amber-400 text-black shadow-lg shadow-amber-500/25 hover:shadow-amber-500/50 hover:scale-105',
    secondary:
      'bg-transparent border-2 border-green-400/60 text-green-300 hover:bg-green-400/10 hover:border-green-400 hover:scale-105',
    green:
      'bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-lg shadow-green-600/25 hover:shadow-green-500/50 hover:scale-105',
    ghost:
      'bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:scale-105',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
    xl: 'px-10 py-5 text-lg',
  };

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const inner = (
    <>
      {icon && <span>{icon}</span>}
      {children}
    </>
  );

  if (href) {
    return (
      <motion.div whileTap={{ scale: 0.97 }}>
        <Link href={href} className={cls} {...props}>
          {inner}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cls}
      {...props}
    >
      {inner}
    </motion.button>
  );
}
