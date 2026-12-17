'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import styles from './SideProjectCard.module.css';

const ACCENTS = ['var(--pink)', 'var(--blue)', 'var(--orange)', 'var(--lime)'];

export default function SideProjectCard({
    ProjectName,
    Description,
    Url,
    PageUrl,
    backgroundColor = '#f0f0f0',
    onClick,
    index = 0,
    isExternal = false,
}) {
    // 3D tilt that follows the pointer across the card
    const px = useMotionValue(0);
    const py = useMotionValue(0);
    const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 200, damping: 18 });
    const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 18 });

    const onMove = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
    };
    const onLeave = () => {
        px.set(0);
        py.set(0);
    };

    const tilt = index % 2 ? 1.5 : -1.5;

    const content = (
        <motion.div
            className={styles.card}
            style={{ rotateX, rotateY, '--accent': ACCENTS[index % ACCENTS.length], '--tilt': `${tilt}deg` }}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            initial={{ opacity: 0, y: 60, rotate: tilt * 3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 120, damping: 15, delay: index * 0.12 }}
        >
            {/* Visual Container */}
            <div className={styles.visualContainer} style={{ backgroundColor }}>
                <Image
                    src={Url}
                    alt={ProjectName || "Project"}
                    fill
                    sizes="(max-width: 900px) 90vw, 35vw"
                    className={styles.image}
                />
                <span className={styles.arrow} aria-hidden="true">↗</span>
            </div>

            {/* Info Container */}
            <div className={styles.infoContainer}>
                <h3 className={styles.title}>{ProjectName}</h3>
                <p className={styles.description}>{Description}</p>
            </div>
        </motion.div>
    );

    if (!PageUrl) return content; // Fallback if no URL

    return isExternal ? (
        <a
            href={PageUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClick}
            className={styles.linkWrapper}
            data-cursor="Open ↗"
        >
            {content}
        </a>
    ) : (
        <Link
            href={PageUrl}
            onClick={onClick}
            className={styles.linkWrapper}
            data-cursor="View ↗"
        >
            {content}
        </Link>
    );
}
