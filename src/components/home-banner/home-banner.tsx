"use client";

import styles from "./home-banner.module.scss";
import { Videoprofile } from "../videoprofile/videoprofile";
import { TypewriterText } from "../typewriter-text/typewriter-text";
import { MagneticWrapper } from "../magnetic-wrapper/magnetic-wrapper";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, localizePath } from "src/i18n";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowDown,
  faCode,
  faMasksTheater,
  faPodcast,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useState } from "react";

export const HomerBanner = () => {
  const pathname = usePathname() || "/";
  const locale = getLocaleFromPathname(pathname);
  const [isSparkling, setIsSparkling] = useState(false);

  const typewriterWords =
    locale === "it"
      ? [
          "Creative Web Developer",
          "Improvvisatore Teatrale",
          "Stand-up Comedian",
          "Serial Experience Seeker",
          "Frontend Architect",
        ]
      : [
          "Creative Web Developer",
          "Theatre Improviser",
          "Stand-up Comedian",
          "Serial Experience Seeker",
          "Frontend Architect",
        ];

  const scrollToContent = () => {
    const el = document.getElementById("who-am-i");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const triggerSparkleBurst = () => {
    setIsSparkling(true);
    setTimeout(() => setIsSparkling(false), 1400);
  };

  return (
    <section className={`dz-home-banner ${styles.heroSection}`}>
      {/* Atmospheric Background Blobs */}
      <div className={styles.blobContainer} aria-hidden="true">
        <div className={styles.blobOne} />
        <div className={styles.blobTwo} />
        <div className={styles.blobThree} />
        <div className={styles.gridOverlay} />
      </div>

      <div className="container">
        <div className={styles.heroContent}>
          {/* Status Availability Pill */}
          <div className={styles.statusPill}>
            <span className={styles.statusDot} />
            <span className={styles.statusText}>
              {locale === "it"
                ? "Disponibile per Talk & Progetti Creativi"
                : "Available for Talks & Creative Projects"}
            </span>
          </div>

          {/* Circular Glowing Videoprofile with 3D Badges */}
          <div
            className={`${styles.avatarWrapper} ${
              isSparkling ? styles.avatarSparkle : ""
            }`}
            onClick={triggerSparkleBurst}
          >
            <div className={styles.avatarGlowRing} />
            <div className={styles.avatarCircle}>
              <Videoprofile />
            </div>

            {/* Left badge: Code craft */}
            <div className={styles.badgeCoder}>
              <FontAwesomeIcon icon={faCode} />{" "}
              <span>{locale === "it" ? "Coder" : "Coder"}</span>
            </div>

            {/* Right badge: Theatre & Comedy */}
            <div className={styles.badgeImproviser}>
              <FontAwesomeIcon icon={faMasksTheater} />{" "}
              <span>{locale === "it" ? "Improvvisatore" : "Improviser"}</span>
            </div>

            {/* Bottom Floating badge: Podcast */}
            <div className={styles.badgeShiftati}>
              <FontAwesomeIcon icon={faPodcast} />{" "}
              <span>Shiftato di Testa</span>
            </div>
          </div>

          {/* Hero Titles & Identity */}
          <div className={styles.identity}>
            <div className={styles.introTagRow}>
              <span className={styles.introTag}>
                {locale === "it" ? "EHILÀ! SONO" : "HEY! I AM"}
              </span>
            </div>

            <h1 className={styles.heroName}>DANIEL ZOTTI</h1>

            <div className={styles.roleContainer}>
              <TypewriterText
                words={typewriterWords}
                className={styles.typewriter}
                typingSpeed={75}
                deletingSpeed={40}
                pauseMs={2200}
              />
            </div>

            <p className={styles.heroSubtext}>
              {locale === "it"
                ? "Senior Frontend Engineer di giorno, improvvisatore teatrale e stand-up comedian di notte. Trasformo codice complesso in esperienze web fluide, audaci e indimenticabili."
                : "Senior Frontend Engineer by day, theatre improviser and stand-up comedian by night. Transforming complex code into fluid, bold and unforgettable web experiences."}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className={styles.ctaRow}>
            <MagneticWrapper strength={0.25}>
              <button
                onClick={scrollToContent}
                className={styles.exploreBtn}
                aria-label={
                  locale === "it"
                    ? "Scorri ai contenuti principali"
                    : "Scroll to main content"
                }
              >
                <span>
                  {locale === "it" ? "Scopri Il Mio Mondo" : "Explore My World"}
                </span>
                <FontAwesomeIcon
                  icon={faArrowDown}
                  className={styles.btnIcon}
                />
              </button>
            </MagneticWrapper>

            <MagneticWrapper strength={0.2}>
              <Link
                href={localizePath("/projects", locale as "en" | "it")}
                className={styles.secondaryBtn}
              >
                <FontAwesomeIcon
                  icon={faRocket}
                  className={styles.secondaryBtnIcon}
                />
                <span>
                  {locale === "it" ? "I Miei Progetti" : "Featured Projects"}
                </span>
              </Link>
            </MagneticWrapper>
          </div>
        </div>
      </div>
    </section>
  );
};
