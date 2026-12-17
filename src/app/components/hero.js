'use client';
import { useEffect } from 'react';
import styles from '../page.module.css';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import TextType from './TextType/TextType.jsx';
import Card from './HeroCard/Card.jsx';
import SpinBadge from './fun/SpinBadge';
import {
  Sparkle, Smiley, Squiggle, Asterisk, Ring, Bolt, Blob, Flower, CurlyArrow,
} from './fun/Shapes';

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // controls delay between children
      when: "beforeChildren",
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// The headline drops in one letter at a time, each from its own tilt
const headlineVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
};

const TILTS = [-24, 18, -12, 30, -18, 12, -30, 20, -10, 26, -16, 14];

const letterVariants = {
  hidden: (i) => ({ opacity: 0, y: 90, rotate: TILTS[i % TILTS.length], scale: 0.6 }),
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 420, damping: 16 },
  },
};

function Word({ word, offset, className }) {
  return (
    <span className={`${styles.word} ${className || ''}`} aria-hidden="true">
      {word.split('').map((ch, i) => (
        <motion.span
          key={i}
          custom={offset + i}
          variants={letterVariants}
          className={styles.letter}
          whileHover={{
            y: -18,
            rotate: (offset + i) % 2 ? 12 : -12,
            transition: { type: 'spring', stiffness: 500, damping: 10 },
          }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/* A prop that drifts against the pointer — deeper props move further */
function Prop({ mx, my, depth = 1, className, children }) {
  const x = useTransform(mx, (v) => v * depth * 26);
  const y = useTransform(my, (v) => v * depth * 26);
  return (
    <motion.div className={`${styles.prop} ${className}`} style={{ x, y }}>
      {children}
    </motion.div>
  );
}

export default function Hero() {
  // Pointer position, -0.5…0.5 across the viewport, smoothed
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });

  useEffect(() => {
    const move = (e) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [rawX, rawY]);

  return (
    <div className={styles.heroWrap}>
      {/* ── Floating props ── */}
      <div className={styles.props} aria-hidden="true">
        <Prop mx={mx} my={my} depth={1.2} className={styles.p1}>
          <Sparkle size={96} color="var(--lime)" className="fun-spin" />
        </Prop>
        <Prop mx={mx} my={my} depth={-0.9} className={styles.p2}>
          <Smiley size={88} className="fun-wobble" />
        </Prop>
        <Prop mx={mx} my={my} depth={0.6} className={styles.p3}>
          <Squiggle width={150} color="var(--pink)" className="fun-float" />
        </Prop>
        <Prop mx={mx} my={my} depth={-1.4} className={styles.p4}>
          <Blob size={120} color="var(--lilac)" />
        </Prop>
        <Prop mx={mx} my={my} depth={1.6} className={styles.p5}>
          <Asterisk size={62} className="fun-spin-fast" />
        </Prop>
        <Prop mx={mx} my={my} depth={-0.7} className={styles.p6}>
          <Ring size={58} className="fun-float-slow" />
        </Prop>
        <Prop mx={mx} my={my} depth={1} className={styles.p7}>
          <Bolt size={62} className="fun-wobble" />
        </Prop>
        <Prop mx={mx} my={my} depth={-1.8} className={styles.p8}>
          <Sparkle size={30} color="var(--pink)" className="fun-twinkle" />
        </Prop>
        <Prop mx={mx} my={my} depth={2} className={styles.p9}>
          <Sparkle size={24} color="var(--blue)" className="fun-twinkle" />
        </Prop>
        <Prop mx={mx} my={my} depth={-1.1} className={styles.p10}>
          <Flower size={58} color="var(--orange)" className="fun-spin-rev" />
        </Prop>
      </div>

      <motion.div
        className={styles.hero}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 1. Link */}
        <motion.a
          href="/kredx-express"
          variants={itemVariants}
          className={styles.cuttochase}
          whileHover={{
            scale: 1.08,
            rotate: -2,
            transition: { duration: 0.2 },
          }}
          whileTap={{ scale: 0.9 }}
        >
          <span className={styles.liveDot} aria-hidden="true" />
          Shortcut to my best work yet →
        </motion.a>

        {/* 2. Heading */}
        <motion.h2 variants={headlineVariants} aria-label="i hate design" className={styles.headline}>
          <Word word="i" offset={0} />
          <span className={styles.hateWrap}>
            <Word word="hate" offset={1} className={styles.hate} />
            <svg className={styles.scribble} viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
              <motion.path
                d="M18 64 C20 22, 140 8, 238 18 C300 26, 296 86, 210 102 C120 116, 30 104, 14 74 C6 54, 40 36, 110 30"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.9, ease: 'easeInOut' }}
              />
            </svg>
          </span>
          <Word word="design" offset={5} />
        </motion.h2>

        {/* 3. Paragraph */}
        <motion.div
          className={styles.experiences}
          variants={itemVariants}
        >
          <motion.div
            variants={itemVariants}
            className={styles.whennot}
          >
            <span className={styles.whennotside}>if it</span>
            <span className={styles.whennotmain}>
              <TextType
                text={[
                  "isn't as intuitive as drinking water",
                  "feels like solving a riddle every time",
                  "makes users think harder"
                ]}
                typingSpeed={60}
                as={"span"}
                pauseDuration={8000}
                showCursor={true}
                textColors={["var(--ink)"]}
              />
            </span>
            <span className={styles.whennotside}>and so I</span>
          </motion.div>
        </motion.div>
        <motion.div
          className={styles.cardrow}
          variants={itemVariants}>
          <div className={styles.dragHint} aria-hidden="true">
            <span>psst… drag us</span>
            <CurlyArrow size={56} className={styles.dragArrow} />
          </div>
          <Card
            bgColor="#c9f26b"
            image="'/aditatdod.webp'"
            text="studied Bachelor of Design at DTU for 4 years"
            rotation={12.44}
            tape="var(--pink)"
            floatDelay={0}
          />
          <Card
            bgColor="#ffd23f"
            image="'/exp.webp'"
            text="designed for 1 Cr+  users across fintech, e-commerce & OTT"
            rotation={-3.89}
            tape="var(--sky)"
            floatDelay={0.8}
          />
          <Card
            bgColor="#ff9cc8"
            image="'/comps.webp'"
            text="got recognized at leading design competitions "
            rotation={7.24}
            tape="var(--lime)"
            floatDelay={1.6}
          />
          <Card
            bgColor="#c4b0ff"
            image="'/dtu.webp'"
            text="discussed my work with design experts from IITs"
            rotation={-9.7}
            tape="var(--sun)"
            floatDelay={2.4}
          />

        </motion.div>
        <motion.div variants={itemVariants} className={styles.taglineRow}>
          <p className={styles.tagline}>only to end up...</p>
          <SpinBadge text="Portfolio ✦ Adit Saxena ✦ Portfolio ✦ Adit Saxena ✦ " size={112} bg="var(--lime)" className={styles.heroBadge}>
            <span className={`${styles.badgeArrow} fun-bounce`}>↓</span>
          </SpinBadge>
        </motion.div>
      </motion.div>
    </div>
  );
}
