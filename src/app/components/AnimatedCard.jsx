'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/* Cards spring up into place, with a little tilt that straightens out */
export default function AnimatedCard({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -100px 0px' });
  const tilt = Math.round(delay * 10) % 2 ? 2.5 : -2.5;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 70, rotate: tilt, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, rotate: 0, scale: 1 } : {}}
      transition={{ type: 'spring', stiffness: 120, damping: 16 }}
    >
      {children}
    </motion.div>
  );
}
