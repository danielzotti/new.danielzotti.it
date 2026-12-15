"use client";

import Link from "next/link";
import styles from "./home-social-link.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { MagneticWrapper } from "../magnetic-wrapper/magnetic-wrapper";

export interface HomeSocialLinkProps {
  icon: IconProp;
  name: string;
  url: string;
}

export const HomeSocialLink = ({ icon, name, url }: HomeSocialLinkProps) => {
  const ariaLabel = `Open ${name} profile`;

  return (
    <MagneticWrapper strength={0.3} className={styles.cardWrapper}>
      <Link
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        title={name}
        className={styles.socialCard}
      >
        <div className={styles.iconCircle}>
          <FontAwesomeIcon icon={icon} className={styles.icon} />
        </div>
        <div className={styles.name}>{name}</div>
      </Link>
    </MagneticWrapper>
  );
};
