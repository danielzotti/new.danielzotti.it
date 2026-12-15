"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { getLocaleFromPathname, localizePath } from "src/i18n";
import styles from "./home-section-teaser.module.scss";
import { TiltCard } from "../tilt-card/tilt-card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export interface TeaserProps {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  path: string;
  target?: "_self" | "_blank";
  index?: string;
}

export const HomeSectionTeaser = ({
  icon,
  title,
  subtitle,
  path,
  target = "_self",
  index,
}: TeaserProps) => {
  const pathname = usePathname() || "/";
  const locale = getLocaleFromPathname(pathname);
  const localizedPath = path.startsWith("http")
    ? path
    : localizePath(path, locale);

  return (
    <TiltCard maxTilt={6} className={styles.tiltWrapper}>
      <Link
        href={localizedPath}
        target={target}
        className={`dz-section-teaser ${styles.teaserContainer}`}
      >
        <div className={styles.topRow}>
          <div className={styles.iconContainer}>
            {icon && <div className={styles.icon}>{icon}</div>}
          </div>
          <div className={styles.metaRow}>
            {index && <span className={styles.indexBadge}>{index}</span>}
            <div className={styles.arrowCircle}>
              <FontAwesomeIcon
                icon={faArrowRight}
                className={styles.arrowIcon}
              />
            </div>
          </div>
        </div>

        <div className={styles.content}>
          <h3 className={styles.title}>{title}</h3>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>

        <div className={styles.cardHoverGlow} />
      </Link>
    </TiltCard>
  );
};
