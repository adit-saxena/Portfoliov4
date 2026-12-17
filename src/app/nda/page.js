"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import HeaderP from '../components/headerProjects';
import styles from './internal.module.css';
import { Burst, Sparkle, Smiley, Squiggle } from '../components/fun/Shapes';
export default function NDAPage() {
    return (
        <div>
            <HeaderP
                BGColor={"transparent"}
                DSColor={"rgba(0, 0, 0, 0.05 )"}
            />

            <main className={styles.container}>
                <div className={styles.contentWrapper}>
                    {/* Props */}
                    <Sparkle size={70} color="var(--lime)" className={`${styles.prop1} fun-spin`} />
                    <Smiley size={64} className={`${styles.prop2} fun-wobble`} />
                    <Squiggle width={120} color="var(--pink)" className={`${styles.prop3} fun-float`} />

                    <div className={styles.illustration}>
                        <Burst size={320} color="var(--sun)" points={16} inner={40} className={`${styles.illustrationBurst} fun-spin`} />
                        <Image
                            src="/NDA.webp"
                            alt="NDA Locked Content"
                            fill
                            style={{ objectFit: 'contain' }}
                        />
                    </div>

                    <h1 className={styles.title}>TOP SECRET</h1>

                    <p className={styles.description}>
                        Shhh! This project is currently locked away in a high-security digital vault.
                        While I can't show it publicly yet, I'd love to walk you through it privately.
                        Let's chat!
                    </p>

                    <a href="mailto:aditsaxena2004@gmail.com" className={styles.ctaButton}>
                        Contact Me
                    </a>
                </div>
            </main>

        </div>
    );
}
