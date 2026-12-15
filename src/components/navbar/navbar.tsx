"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { config } from "src/config";
import { getLocaleFromPathname, localizePath } from "src/i18n";
import styles from "./navbar.module.scss";
import logo from "public/static/images/brand/danielzotti-logo-medium.webp";
import { ThemeSelector } from "src/components/theme-selector/theme-selector";
import { LanguageSelector } from "src/components/language-selector/language-selector";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";

interface NavbarItem {
  path: string;
  label: string;
}

export const Navbar = () => {
  const pathName = usePathname();
  const locale = getLocaleFromPathname(pathName || "/");
  const t = useTranslations("navbar");

  const items: NavbarItem[] = [
    {
      path: config.urls.aboutMe,
      label: t("aboutMe"),
    },
    {
      path: config.urls.blog,
      label: t("blog"),
    },
    {
      path: config.urls.projects,
      label: t("projects"),
    },
    {
      path: config.urls.openSource,
      label: t("openSource"),
    },
  ];

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  const toggleMenu = useCallback(() => {
    setIsOpen((open) => !open);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isHome =
    pathName === `/${locale}` || pathName === `/${locale}/` || pathName === "/";

  return (
    <>
      <header
        className={`dz-navbar ${styles.navbar} ${isScrolled ? styles.isScrolled : ""} ${
          isOpen ? styles.isOpen : ""
        }`}
      >
        <div className={styles.navContainer}>
          {/* Brand Logo */}
          <Link
            href={localizePath(config.urls.home, locale)}
            className={styles.logoLink}
            title={t("homeTitle")}
            onClick={closeMenu}
          >
            <div className={styles.logoBadge}>
              <Image
                className="dz-navbar__logo"
                src={logo}
                alt="Daniel Zotti logo"
                width={36}
                height={22}
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className={styles.desktopNav}>
            {items.map((item) => {
              const itemPath = localizePath(item.path, locale);
              const isActive = pathName?.startsWith(itemPath);

              return (
                <Link
                  key={item.path}
                  href={itemPath}
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ""}`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className={styles.activeIndicator} />}
                </Link>
              );
            })}
          </nav>

          {/* Controls: Language & Theme */}
          <div className={styles.controls}>
            <div className={styles.controlPill}>
              <LanguageSelector />
            </div>
            <div className={styles.controlPill}>
              <ThemeSelector />
            </div>

            {/* Mobile Hamburger Button */}
            <button
              className={styles.hamburgerBtn}
              onClick={toggleMenu}
              aria-label={t("hamburger")}
              aria-expanded={isOpen}
            >
              <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      {isOpen && (
        <div className={`dz-navbar-mobile-menu ${styles.mobileOverlay}`}>
          <div className={styles.mobileBackdrop} onClick={closeMenu} />
          <div className={styles.mobileMenuContent}>
            <div className={styles.mobileTopBar}>
              <span className={styles.mobileCategoryTag}>
                {t("navigation")}
              </span>
              <button
                className={styles.mobileCloseBtn}
                onClick={closeMenu}
                aria-label={t("closeMenu")}
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>

            <nav className={styles.mobileLinks}>
              <Link
                href={localizePath(config.urls.home, locale)}
                className={`${styles.mobileLink} ${isHome ? styles.mobileLinkActive : ""}`}
                onClick={closeMenu}
              >
                <span className={styles.mobileLinkIndex}>01</span>
                <span>{t("home")}</span>
              </Link>
              {items.map((item, index) => {
                const itemPath = localizePath(item.path, locale);
                const isActive = pathName?.startsWith(itemPath);
                const numberStr = `0${index + 2}`;

                return (
                  <Link
                    key={item.path}
                    href={itemPath}
                    className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ""}`}
                    onClick={closeMenu}
                  >
                    <span className={styles.mobileLinkIndex}>{numberStr}</span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className={styles.mobileFooterControls}>
              <div className={styles.mobileFooterGroup}>
                <span className={styles.mobileFooterLabel}>
                  {t("language")}
                </span>
                <LanguageSelector />
              </div>
              <div className={styles.mobileFooterGroup}>
                <span className={styles.mobileFooterLabel}>{t("theme")}</span>
                <ThemeSelector />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
