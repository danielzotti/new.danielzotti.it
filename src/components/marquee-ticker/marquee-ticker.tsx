"use client";

import { usePathname } from "next/navigation";
import { getLocaleFromPathname } from "src/i18n";
import styles from "./marquee-ticker.module.scss";

interface MarqueeTickerProps {
  items?: string[];
  direction?: "left" | "right";
  speedSeconds?: number;
  locale?: string;
}

const DEFAULT_ITEMS_IT = [
  "CREATIVE WEB DEVELOPER",
  "✦",
  "IMPROVVISAZIONE TEATRALE",
  "✦",
  "SVILUPPO NEXT.JS & REACT",
  "✦",
  "STAND-UP COMEDY",
  "✦",
  "20 ANNI DI CODICE",
  "✦",
  "SHIFTATI DI TESTA PODCAST",
  "✦",
  "TYPESCRIPT & SCSS",
  "✦",
  "COMMUNITY KRAZYDEV FVG",
  "✦",
  "BROWSER APIS & PERFORMANCE",
  "✦",
];

const DEFAULT_ITEMS_EN = [
  "CREATIVE WEB DEVELOPER",
  "✦",
  "THEATRE IMPROVISATION",
  "✦",
  "NEXT.JS & REACT CRAFT",
  "✦",
  "STAND-UP COMEDY",
  "✦",
  "20 YEARS OF CODE",
  "✦",
  "SHIFTATI DI TESTA PODCAST",
  "✦",
  "TYPESCRIPT & SCSS",
  "✦",
  "KRAZYDEV FVG COMMUNITY",
  "✦",
  "BROWSER APIS & PERFORMANCE",
  "✦",
];

export const MarqueeTicker = ({
  items,
  direction = "left",
  speedSeconds = 35,
  locale: customLocale,
}: MarqueeTickerProps) => {
  const pathname = usePathname() || "/";
  const activeLocale = customLocale || getLocaleFromPathname(pathname);
  const displayItems =
    items || (activeLocale === "it" ? DEFAULT_ITEMS_IT : DEFAULT_ITEMS_EN);

  return (
    <div
      className={styles.marqueeWrapper}
      aria-hidden="true"
      style={
        { "--marquee-duration": `${speedSeconds}s` } as React.CSSProperties
      }
    >
      <div
        className={`${styles.marqueeTrack} ${
          direction === "right" ? styles.reverse : ""
        }`}
      >
        <div className={styles.marqueeContent}>
          {displayItems.map((item, idx) => (
            <span
              key={`row1-${idx}`}
              className={item === "✦" ? styles.star : styles.pill}
            >
              {item}
            </span>
          ))}
        </div>
        <div className={styles.marqueeContent}>
          {displayItems.map((item, idx) => (
            <span
              key={`row2-${idx}`}
              className={item === "✦" ? styles.star : styles.pill}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
