'use client';

import { motion } from 'motion/react';

// A negative bottom margin (the old default) only counts an element "in view"
// once it's well inside the viewport, which reads as photos popping in late
// mid-scroll — especially on a fast mobile flick through a single-column grid.
// A generous positive margin instead reveals things just *before* they'd
// scroll into view, so nothing visibly pops in.
const EARLY_VIEWPORT = { once: true as const, margin: '200px 0px 200px 0px' };

export default function RevealOnScroll({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={EARLY_VIEWPORT}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
