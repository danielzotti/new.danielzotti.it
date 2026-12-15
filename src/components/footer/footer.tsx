"use client";

import {
  faFacebook,
  faGithub,
  faInstagram,
  faLinkedin,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { config } from "src/config";
import { getLocaleFromPathname, localizePath } from "src/i18n";
import { AppVersion } from "../app-version/app-version";
import { MagneticWrapper } from "../magnetic-wrapper/magnetic-wrapper";
import styles from "./footer.module.scss";

export const Footer = () => {
  const pathName = usePathname() || "/";
  const locale = getLocaleFromPathname(pathName);

  const socialLinks = [
    { icon: faGithub, url: config.social.github.url, name: "GitHub" },
    { icon: faLinkedin, url: config.social.linkedin.url, name: "LinkedIn" },
    { icon: faInstagram, url: config.social.instagram.url, name: "Instagram" },
    { icon: faYoutube, url: config.social.youtube.url, name: "YouTube" },
    { icon: faFacebook, url: config.social.facebook.url, name: "Facebook" },
  ];

  return (
    <footer className={`dz-footer ${styles.footer}`}>
      <div className={styles.glowLine} />
      <div className="container">
        <div className={styles.inner}>
          {/* Top Stage Branding */}
          <div className={styles.branding}>
            <div className={styles.nameBadge}>
              <span className={styles.name}>DANIEL ZOTTI</span>
              <span className={styles.role}>
                {locale === "it"
                  ? "Ingegneria & Web di giorno • Comicità e Creatività di notte"
                  : "Engineering & Web by day • Comedy & Creativity by night"}
              </span>
            </div>
            <p className={styles.description}>
              {locale === "it"
                ? "Ingegnere, improvvisatore, comico, podcaster, organizzatore di eventi, creativo ed entusiasta di tutto quello che offre la vita. Sono di Trieste!"
                : "Web Engineer, improviser, comedian, podcaster, event organizer, creative and enthusiast of everything life has to offer. I am from Trieste!"}
            </p>
          </div>

          {/* Social Icons row */}
          <div className={styles.socialRow}>
            {socialLinks.map((s) => (
              <MagneticWrapper key={s.name} strength={0.3}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                  aria-label={s.name}
                  title={s.name}
                >
                  <FontAwesomeIcon icon={s.icon} />
                </a>
              </MagneticWrapper>
            ))}
          </div>

          {/* Bottom metadata */}
          <div className={styles.bottomBar}>
            <MagneticWrapper strength={0.2}>
              <Link
                href={localizePath(config.urls.cookiePolicy, locale)}
                className={styles.policyLink}
              >
                <span className={styles.cookieIcon}>🍪</span>
                <span className={styles.policyText}>Cookie Policy</span>
              </Link>
            </MagneticWrapper>

            <MagneticWrapper strength={0.2}>
              <AppVersion />
            </MagneticWrapper>
          </div>
        </div>
      </div>
    </footer>
  );
};
