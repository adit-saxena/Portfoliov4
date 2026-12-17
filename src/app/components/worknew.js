'use client';

import Image from 'next/image';
import styles from '../page.module.css';
import Tags from './tags';
import Link from 'next/link';

export default function WorkNew({
  Tag1,
  Tag2,
  Tag3,
  ProjectName,
  OneLiner,
  Description,
  Url,
  PageUrl,
  backgroundColor,
  onClick,
  index = 0,
  isExternal = false, // default: internal
}) {
  const isVideo = Url?.toLowerCase().endsWith('.webm');
  const number = String(index + 1).padStart(2, '0');

  const content = (
    <div className={styles.outerbox} style={{ '--proj': backgroundColor }}>
      {/* 1. Visual Container */}
      <div className={styles.visualContainer} style={{ backgroundColor }}>
        <div className={styles.visualMedia}>
          {isVideo ? (
            <video
              src={Url}
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <Image
              src={Url}
              alt="Project Visual"
              fill
              sizes="(max-width: 700px) 90vw, 70vw"
              style={{ objectFit: 'cover' }}
            />
          )}
        </div>

        {/* Stickers on the cover */}
        <span className={styles.indexBadge} aria-hidden="true">{number}</span>
        <span className={styles.cornerArrow} aria-hidden="true">↗</span>
      </div>

      {/* Info Container */}
      <div className={styles.infoContainer}>
        {/* 2. Project Title */}
        <h2 className={styles.projectName}>
          <span className={styles.projectDot} style={{ backgroundColor }} aria-hidden="true" />
          {Tag1 === "Internship" || !ProjectName ? (ProjectName || "Project") : ProjectName}
        </h2>

        {/* Right Column: OneLiner, Description, Tags */}
        <div className={styles.projectDetails}>
          {/* 3. One-Liner */}
          <h3 className={styles.oneLiner}>
            {OneLiner}
          </h3>

          {/* 4. Descriptive Text (< 25 words) */}
          <p className={styles.description}>
            {Description}
          </p>

          {/* 5. Tags */}
          <div className={styles.tagrow}>
            {Tag1 && <Tags Text={Tag1} tone={index} />}
            {Tag2 && <Tags Text={Tag2} tone={index + 1} />}
            {Tag3 && <Tags Text={Tag3} tone={index + 2} />}
          </div>
        </div>
      </div>
    </div>
  );

  return isExternal ? (
    <a href={PageUrl} target="_blank" rel="noopener noreferrer" onClick={onClick} className={styles.cardLink} data-cursor="Open ↗">
      {content}
    </a>
  ) : (
    <Link href={PageUrl} onClick={onClick} className={styles.cardLink} data-cursor="View ↗">
      {content}
    </Link>
  );
}
