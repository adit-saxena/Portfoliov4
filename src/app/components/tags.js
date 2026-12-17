'use client';
import styles from '../page.module.css';

// Tags cycle through the pop palette so every row of pills is a different mix
const TONES = ['var(--lime)', 'var(--lilac)', 'var(--sun)', 'var(--sky)', 'var(--pink)', 'var(--mint)'];

// Tags.js
export default function Tags({ Text, tone = 0 }) {
  return (
    <div className={styles.tag} style={{ '--tag': TONES[tone % TONES.length] }}>
      <p>{Text}</p>
    </div>
  );
}
