"use client";

import React, { type JSX } from "react";
import { toFormattedDate } from "../../utils/date";
import styles from "./teaser.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faCalendar,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { getLocaleFromPathname, localizePath } from "src/i18n";
import { TiltCard } from "../tilt-card/tilt-card";

export interface TeaserProps {
  title: string;
  url: string;
  description?: string;
  tags?: Array<string>;
  date?: string;
  target?: "_self" | "_blank";
  isFeatured?: boolean;
  featuredBadgeLabel?: string;
  readMoreLabel?: string;
}

export const Teaser = ({
  title,
  description,
  url,
  tags,
  date,
  target = "_self",
  isFeatured = false,
  featuredBadgeLabel,
  readMoreLabel,
}: TeaserProps): JSX.Element => {
  const pathname = usePathname() || "/";
  const locale = getLocaleFromPathname(pathname);
  const href = url.startsWith("http") ? url : localizePath(url, locale);
  const tBlog = useTranslations("blog");
  const badgeText = featuredBadgeLabel || tBlog("featuredArticle");
  const defaultReadMore = locale === "it" ? "Scopri di più" : "Read more";
  const readMoreText = readMoreLabel || defaultReadMore;

  return (
    <TiltCard
      maxTilt={5}
      className={`${styles.tiltWrapper} ${isFeatured ? styles.isFeaturedTilt : ""}`}
    >
      <Link
        className={`dz-teaser ${styles.wrapper} ${isFeatured ? styles.isFeatured : ""}`}
        href={href}
        target={target}
      >
        <div className={styles.topMeta}>
          <div className={styles.topMetaLeft}>
            {isFeatured && (
              <span className={styles.featuredBadge}>
                <span className={styles.featuredStar} aria-hidden="true">
                  ★
                </span>
                <span>{badgeText}</span>
              </span>
            )}
            {date && (
              <span className={styles.date}>
                <FontAwesomeIcon
                  icon={faCalendar}
                  aria-label="Publication date"
                />
                &nbsp;{toFormattedDate(date, locale)}
              </span>
            )}
          </div>
          {target === "_blank" && (
            <div className={styles.newWindow}>
              <FontAwesomeIcon
                icon={faArrowUpRightFromSquare}
                aria-label="Opens in new window"
              />
            </div>
          )}
        </div>

        <h2 className={styles.title}>{title}</h2>

        {description && <p className={styles.description}>{description}</p>}

        {tags && tags.length > 0 && (
          <div className={styles.tagsContainer}>
            {tags.map((tag) => (
              <span key={tag} className={styles.tagChip}>
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className={styles.readMore}>
          <span>{readMoreText}</span>
          <span className={styles.readArrow}>→</span>
        </div>
      </Link>
    </TiltCard>
  );
};
