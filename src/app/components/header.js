'use client';

import { useState } from 'react';
import styles from '../page.module.css';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Sparkle } from './fun/Shapes';

export default function Header({ BGColor, DSColor }) {
  // Tuck the header away while scrolling down, bring it back on the way up
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240);
  });

  return (
    <motion.header
      className={styles.header}
      style={{
        backgroundColor: BGColor,
        boxShadow: DSColor ? `0px 1px 0px ${DSColor}` : 'none',
      }}
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <motion.div
        className={styles.namePill}
        initial={{ opacity: 0, y: -30, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        whileHover={{ rotate: 2, scale: 1.04 }}
        transition={{ type: 'spring', stiffness: 260, damping: 14 }}
      >
        <span className={styles.wave} aria-hidden="true">👋</span>
        <p>
          <i>Hi! I'm </i><b>Adit Saxena</b>
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: -30, rotate: 6 }}
        animate={{ opacity: 1, y: 0, rotate: 2 }}
        transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}
        whileHover={{
          scale: 1.08,
          rotate: -2,
          transition: { duration: 0.2 },
        }}
        whileTap={{ scale: 0.92 }}
      >
        <nav>
          <a href="/ProductDesigner_AditSaxena.pdf" target='_blank' className={styles.resumeButton}>
            <Sparkle size={16} color="var(--pink)" stroke={6} className={styles.resumeStar} />
            resume
          </a>
        </nav>
      </motion.div>
    </motion.header>
  );
}
