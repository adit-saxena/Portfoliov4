'use client';
import styles from '../page.module.css';
import { motion } from 'framer-motion';
import TextType from './TextType/TextType.jsx';
import Card from './HeroCard/Card.jsx';

export default function Hero() {
  return (
    <div>
      <div className={styles.hero}>
        {/* 1. Link */}
        <motion.a
          href="/kredx-express"
          className={`${styles.cuttochase} ${styles.fadeUp}`}
          whileHover={{
            scale: 1.1,
            transition: { duration: 0.2 },
          }}
          whileTap={{ scale: 0.9 }}
        >
          Shortcut to my best work yet →
        </motion.a>

        {/* 2. Heading */}
        <h2 className={styles.fadeUp} style={{ animationDelay: '0.15s' }}>
          i hate design
        </h2>

        {/* 3. Paragraph */}
        <div
          className={`${styles.experiences} ${styles.fadeUp}`}
          style={{ animationDelay: '0.3s' }}
        >
          <div className={styles.whennot}>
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
              />
            </span>
            <span className={styles.whennotside}>and so I</span>
          </div>
        </div>
        <div
          className={`${styles.cardrow} ${styles.fadeUp}`}
          style={{ animationDelay: '0.45s' }}
        >
          <Card
            bgColor="#D6E5BE"
            image="'/aditatdod-card.webp'"
            text="studied Bachelor of Design at DTU for 4 years"
            rotation={12.44}
          />
          <Card
            bgColor="#FAE1A7"
            image="'/exp-card.webp'"
            text="designed for 1 Cr+  users across fintech, e-commerce & OTT"
            rotation={-3.89}
          />
          <Card
            bgColor="#FFCBE1"
            image="'/comps-card.webp'"
            text="got recognized at leading design competitions "
            rotation={7.24}
          />
          <Card
            bgColor="#DCCCEA"
            image="'/dtu-card.webp'"
            text="discussed my work with design experts from IITs"
            rotation={-9.7}
          />

        </div>
        <p
          className={`${styles.tagline} ${styles.fadeUp}`}
          style={{ animationDelay: '0.6s' }}
        >
          only to end up...
        </p>
      </div>
    </div>
  );
}
