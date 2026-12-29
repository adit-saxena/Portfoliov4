import styles from '../page.module.css';

// Rises in as it scrolls into view and lifts on hover, both in CSS, so the
// card is in the page's HTML and shows without waiting for JavaScript.
export default function AnimatedCard({ children }) {
  return (
    <div className={styles.reveal}>
      <div className={styles.revealHover}>{children}</div>
    </div>
  );
}
