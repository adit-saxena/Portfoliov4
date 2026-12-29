'use client';

import styles from '../page.module.css';
import { motion } from 'framer-motion';

export default function Header({ BGColor, DSColor }) {
  return (
    <header
      className={styles.header}
      style={{
        backgroundColor: BGColor,
        boxShadow: DSColor ? `0px 1px 0px ${DSColor}` : 'none',
      }}
    >
      <div className={styles.fadeIn}>
      <p>
        <i>Hi! I'm </i><b>Adit Saxena</b>
      </p>
      </div>
      <motion.div
      className={styles.fadeIn}
      whileHover={{
        scale: 1.1,
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.9}}>
      <nav>
        <a href="/ProductDesigner_AditSaxena.pdf" target='_blank' className={styles.resumeButton}>resume</a>
      </nav>
      </motion.div>
    </header>
  );
}
