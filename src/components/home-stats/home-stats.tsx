"use client";

import { TiltCard } from "../tilt-card/tilt-card";
import styles from "./home-stats.module.scss";

interface StatItem {
  number: string;
  label: string;
  description: string;
  accent: "cyan" | "magenta" | "amber" | "violet";
}

interface HomeStatsProps {
  stats: StatItem[];
}

export const HomeStats = ({ stats }: HomeStatsProps) => {
  return (
    <div className={styles.statsGrid}>
      {stats.map((stat, idx) => (
        <TiltCard
          key={idx}
          maxTilt={8}
          glare={true}
          className={styles.tiltWrapper}
        >
          <div
            className={`${styles.statCard} ${styles[`accent-${stat.accent}`]}`}
          >
            <div className={styles.cardHeader}>
              <span className={styles.liveDot} />
              <span className={styles.cardIndex}>0{idx + 1}</span>
            </div>
            <div className={styles.numberWrapper}>
              <span className={styles.statNumber}>{stat.number}</span>
            </div>
            <div className={styles.cardFooter}>
              <h3 className={styles.statLabel}>{stat.label}</h3>
              <p className={styles.statDesc}>{stat.description}</p>
            </div>
            <div className={styles.cardBackdropGlow} />
          </div>
        </TiltCard>
      ))}
    </div>
  );
};
