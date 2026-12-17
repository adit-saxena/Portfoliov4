'use client';
import React from "react";
import { motion } from "framer-motion";
import styles from "./footer.module.css";
import { Burst, Sparkle, Flower } from "../fun/Shapes";

const WORDMARK = "Adit Saxena";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Props */}
      <Burst size={110} color="var(--lime)" className={`${styles.propBurst} fun-spin`} />
      <Sparkle size={46} color="var(--pink)" className={`${styles.propSparkle} fun-twinkle`} />
      <Flower size={70} color="var(--lilac)" center="var(--sun)" className={`${styles.propFlower} fun-spin-rev`} />

      <div className={styles.top}>
        <div className={styles.left}>
          <p className={styles.heading}>
            Always open to building great products. <br />
            Reach out at <a href="mailto:aditsaxena2004@gmail.com" className={styles.email}>aditsaxena2004@gmail.com</a>
          </p>
          <p className={styles.made}>
            Made with <span className={styles.heart}>❤️</span> by Adit (& AI)
          </p>
        </div>
        <div className={styles.right}>
          <a href="https://www.behance.net/aditsaxena" target="_blank" rel="noopener noreferrer">
            Behance <span className={styles.arrow}>↗</span>
          </a>
          <a href="https://www.linkedin.com/in/heyadit/" target="_blank" rel="noopener noreferrer">
            LinkedIn <span className={styles.arrow}>↗</span>
          </a>
          <a href="https://www.instagram.com/adit.saxena/" target="_blank" rel="noopener noreferrer">
            Instagram <span className={styles.arrow}>↗</span>
          </a>
        </div>
      </div>

      {/* Giant wordmark — every letter hops when you touch it */}
      {/* The row is what's observed: the letters start clipped below it, and
          an observer on a clipped element never fires. */}
      <motion.div
        className={styles.wordmark}
        aria-hidden="true"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.045 } } }}
      >
        {WORDMARK.split("").map((ch, i) => (
          <motion.span
            key={i}
            className={styles.wordLetter}
            variants={{
              hidden: { y: "105%", rotate: i % 2 ? 12 : -12 },
              shown: { y: "0%", rotate: 0, transition: { type: "spring", stiffness: 260, damping: 14 } },
            }}
            whileHover={{ y: -30, rotate: i % 2 ? 14 : -14, color: ["#d4ff4f", "#ff6fae", "#8fd8ff", "#ffd23f"][i % 4] }}
          >
            {ch === " " ? " " : ch}
          </motion.span>
        ))}
      </motion.div>
    </footer>
  );
}
