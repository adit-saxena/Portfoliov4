'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValue } from 'framer-motion';
import styles from './fun.module.css';

const SPARK_COLORS = ['#d4ff4f', '#ff6fae', '#4a5cff', '#ff8a3d', '#c4b0ff', '#ffd23f'];
const SPARK_SHAPES = ['dot', 'square', 'star', 'dot', 'tri'];

function usePrefersMotion() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setOk(!q.matches);
    update();
    q.addEventListener('change', update);
    return () => q.removeEventListener('change', update);
  }, []);
  return ok;
}

/* ── Rainbow bar across the top that fills as you scroll ── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  return <motion.div className={styles.progress} style={{ scaleX }} aria-hidden="true" />;
}

/* ── A ring that trails the pointer, swells over anything clickable and shows
   a label over elements carrying data-cursor="…". Fine pointers only. ── */
function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 30, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 380, damping: 30, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(fine.matches && !calm.matches);
    update();
    fine.addEventListener('change', update);
    calm.addEventListener('change', update);
    return () => {
      fine.removeEventListener('change', update);
      calm.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e) => {
      const tagged = e.target.closest?.('[data-cursor]');
      setLabel(tagged ? tagged.getAttribute('data-cursor') : '');
      setHovering(!!(tagged || e.target.closest?.('a, button, [role="button"], input, label')));
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const mode = label ? styles.cursorLabel : hovering ? styles.cursorHover : '';

  return (
    <motion.div
      className={`${styles.cursor} ${mode} ${pressed ? styles.cursorPressed : ''}`}
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <span className={styles.cursorInner}>{label}</span>
    </motion.div>
  );
}

/* ── Confetti pop on every click ── */
function ClickSparkles() {
  const layer = useRef(null);
  const allowed = usePrefersMotion();

  useEffect(() => {
    if (!allowed) return;
    const pop = (e) => {
      if (e.button !== 0 || !layer.current) return;
      if (e.target.closest?.('input, textarea, select, video')) return;

      const burst = document.createElement('div');
      burst.className = styles.burst;
      burst.style.left = `${e.clientX}px`;
      burst.style.top = `${e.clientY}px`;

      const count = 9;
      for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        const shape = SPARK_SHAPES[i % SPARK_SHAPES.length];
        p.className = `${styles.spark} ${styles[`spark_${shape}`]}`;
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
        const dist = 38 + Math.random() * 34;
        p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
        p.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
        p.style.setProperty('--rot', `${Math.round(Math.random() * 540 - 270)}deg`);
        p.style.setProperty('--c', SPARK_COLORS[(i + Math.floor(Math.random() * 6)) % SPARK_COLORS.length]);
        burst.appendChild(p);
      }
      layer.current.appendChild(burst);
      setTimeout(() => burst.remove(), 800);
    };
    window.addEventListener('pointerdown', pop, { passive: true });
    return () => window.removeEventListener('pointerdown', pop);
  }, [allowed]);

  return <div ref={layer} className={styles.burstLayer} aria-hidden="true" />;
}

export default function FunLayer() {
  return (
    <>
      <ScrollProgress />
      <ClickSparkles />
      <CursorFollower />
    </>
  );
}
